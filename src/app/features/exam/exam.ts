import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PageHeaderService } from '../../layout/main/Services/page-header-service';
import { ExamService } from './services/exam-service';
import { catchError, EMPTY, finalize } from 'rxjs';
import { ExamDetails } from './interfaces/exam-details';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Question } from './interfaces/questions-response';
import { ActivatedRoute } from '@angular/router';
import { LucideTestTubeDiagonal } from '@lucide/angular';

@Component({
  imports: [],
  selector: 'app-exam',
  styleUrl: './exam.css',
  templateUrl: './exam.html',
})
export class Exam implements OnInit{

  private readonly _header = inject(PageHeaderService);
  private readonly _examService = inject(ExamService);
  private readonly _destroyRef = inject(DestroyRef)
  private readonly _route = inject(ActivatedRoute);


  readonly ExamError = signal<string|null>(null)
  readonly QuestionsError = signal<string|null>(null)
  readonly loading = signal<boolean>(false)
  readonly currentQuestion = signal(1)
  readonly remainingSeconds = signal(313)

  readonly exam = signal<ExamDetails | null>(null)
  readonly questions = signal<Question[]>([])


  ngOnInit(): void {
    const timer = window.setInterval(() => {
      this.remainingSeconds.update((seconds) => Math.max(0, seconds - 1));
    }, 1000);

    this._destroyRef.onDestroy(() => window.clearInterval(timer));
    this._route.paramMap
      .subscribe((params) => {
        const Id = params.get('id');
        if (Id) {
          this.getExamInfo(Id),
          this.getQuestionsIds(Id)
        }
      });
  }

  getExamInfo(examId : string){
    this.loading.set(true);
    this._examService.getExamDetails(examId).pipe(
      catchError((err:any)=>{
        this.ExamError.set(err.error?.message ?? 'Failed to load');
        return EMPTY;
      }),
      finalize(()=> this.loading.set(false)),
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
          this.questions.set(res.payload.questions)
          console.log("The Questions Id" ,this.questions())

        }
      }
    )
  }
}