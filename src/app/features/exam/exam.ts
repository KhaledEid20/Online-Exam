import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PageHeaderService } from '../../layout/main/Services/page-header-service';
import { ExamService } from './services/exam-service';
import { catchError, defer, EMPTY, finalize, Subject, switchMap, tap } from 'rxjs';
import { ExamDetails } from './interfaces/exam-details';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterOutlet , Router} from '@angular/router';
import { LucideTestTubeDiagonal } from '@lucide/angular';
import {mapQuestionsToId} from './exam-mapper'
import { QuestionDetails } from './interfaces/single-question-response';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, RouterOutlet],
  selector: 'app-exam',
  styleUrl: './exam.css',
  templateUrl: './exam.html',
})
export class Exam implements OnInit{

private readonly widthClasses = [
  'w-0', 'w-[10%]', 'w-[20%]', 'w-[30%]', 'w-[40%]', 'w-[50%]',
  'w-[60%]', 'w-[70%]', 'w-[80%]', 'w-[90%]', 'w-full',
];

  private readonly _header = inject(PageHeaderService);
  private readonly _examService = inject(ExamService);
  private readonly _destroyRef = inject(DestroyRef)
  private readonly _route = inject(ActivatedRoute);
  private readonly _router = inject(Router);

  private readonly _formBuilder = inject(FormBuilder);
  readonly QuestionForm = this._formBuilder.group({
    QuestionId: this._formBuilder.control<string | null>(null, Validators.required),
    AnswerId: this._formBuilder.control<string | null>(null, Validators.required),
  });
  // in this map we will save the answers
  AnswersMap = new Map<string , string>();

  readonly loading = signal<boolean>(false)

  readonly ExamCompleted = signal<boolean>(false)
  readonly ExamError = signal<string|null>(null)
  readonly QuestionsError = signal<string|null>(null)
  readonly Qindex = signal(0)
  readonly CurrentQ$ = new Subject<void>()
  readonly CurrentQuestion = signal<QuestionDetails | null>(null)

  readonly ExamStartedDate = signal<Date | null>(null);

  readonly progress = computed(()=>{
    const percentage = Math.floor(((this.Qindex()+1)/this.questions().length)*10)
    return this.widthClasses[percentage]
  })

  readonly exam = signal<ExamDetails | null>(null)
  readonly questions = signal<string[]>([])

  

  constructor() {
    this.CurrentQ$.pipe(
      switchMap(()=>{
          this.loading.set(true)
          return this._examService.getQuestionById(this.questions()[this.Qindex()]).pipe(
              tap((res)=>{
                const data = res.payload.question;
                this.CurrentQuestion.set(data)

                this.QuestionForm.reset(
                  {QuestionId: data.id , AnswerId: this.AnswersMap.get(data.id)?? null},
                  {emitEvent : false}
                )
                
              }),
              catchError((err:any)=>{
                this.QuestionsError.set(err.error?.message ?? 'Failed to load');
                console.log(this.QuestionsError())
                return EMPTY
              }),
              finalize(()=>{
                this.loading.set(false);
                console.log("The Question Fetched : " , this.CurrentQuestion())
              })
          )
      }),
      takeUntilDestroyed(this._destroyRef)
    ).subscribe();

    // creating the answer object
    this.QuestionForm.valueChanges.pipe(
      takeUntilDestroyed(this._destroyRef)
    ).subscribe(({QuestionId , AnswerId})=>{
        if(QuestionId && AnswerId){
          this.AnswersMap.set(QuestionId , AnswerId);
        }
      })
  }

  getExamInfo(examId : string){
    this.loading.set(true);
    this._examService.getExamDetails(examId).pipe(
      catchError((err:any)=>{
        this.ExamError.set(err.error?.message ?? 'Failed to load');
        return EMPTY;
      }),
      finalize(()=> {
        this.loading.set(false)
        this.ExamStartedDate.set(new Date())
      }),
      takeUntilDestroyed(this._destroyRef)
    )
    .subscribe({
      next : (res)=>{
        this.exam.set(res.payload.exam)
        console.log("The Exam Details" ,this.exam())
        this._header.set(`${this.exam()?.title}` , LucideTestTubeDiagonal )
      }
    })
  }

  getQuestionsIds(examId : string){
    this.loading.set(true);
    this._examService.getAllQuestions(examId).pipe(
      catchError((err:any)=>{
        this.QuestionsError.set(err.error?.message ?? 'Failed to load');
        return EMPTY;
      }),
      finalize(()=> this.loading.set(false)),
      takeUntilDestroyed(this._destroyRef)
    )
    .subscribe(
      {
        next : (res)=>{
          this.questions.set(mapQuestionsToId(res.payload.questions))
          this.CurrentQ$.next()
          console.log("The Questions Id" ,this.questions())

        }
      }
    )
  }
  nextQuestion(){
    this.Qindex.update((i)=>i+1);
    this.CurrentQ$.next();
  }
  prevQuestion(){
    this.Qindex.update((i)=>i-1);
    this.CurrentQ$.next();
  }

  submit(){
    const AnswerList = Array.from(this.AnswersMap , ([questionId , answerId]) => ({questionId , answerId}));
    const body = {
      examId : this.exam()?.id,
      answers: AnswerList,
      startedAt : this.ExamStartedDate()?.toISOString()
    }

    this._examService.examSubmission(body).pipe(
        catchError((err:any)=>{
        this.QuestionsError.set(err.error?.message ?? 'Failed to load');
        return EMPTY;
      }),
      takeUntilDestroyed(this._destroyRef)
    ).subscribe({
      next : (res) =>{
        console.log(res);
        this._router.navigate(['review'] , {
          relativeTo:this._route,
          state: {submission : res}
        });
        this.ExamCompleted.set(true);
      }
    })
  }
    // --------Hooks----------
    ngOnInit(): void {

    this._route.paramMap
      .subscribe((params) => {
        const Id = params.get('id');
        if (Id) {
          this.getExamInfo(Id),
          this.getQuestionsIds(Id)
        }
      });
  }
}