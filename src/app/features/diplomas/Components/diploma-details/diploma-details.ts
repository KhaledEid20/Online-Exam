import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PageHeaderService } from '../../../../layout/main/Services/page-header-service';
import { LucideBookOpenCheck } from '@lucide/angular';
import { DiplomasService } from '../../services/diplomas-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, finalize } from 'rxjs';
import { Diploma, Exam } from '../../interfaces/diploma-details';
import { LucideCircleQuestionMark , LucideAlarmClock } from '@lucide/angular';

@Component({
  imports: [LucideCircleQuestionMark , LucideAlarmClock ,RouterLink],
  selector: 'app-diploma-details',
  styleUrl: './diploma-details.css',
  templateUrl: './diploma-details.html',
})
export class DiplomaDetails implements OnInit {
  private readonly _header = inject(PageHeaderService);
  private readonly _diplomasService = inject(DiplomasService);
  private readonly _destroyRef = inject(DestroyRef);
  private readonly _route = inject(ActivatedRoute);

  readonly error = signal<string | null>(null)
  readonly loading = signal<boolean>(false)
  readonly diploma = signal<Diploma | null>(null)
  readonly exams = signal<Exam[]>([])
  

  ngOnInit(): void {
    this._route.paramMap
    .subscribe((params) => {
      const Id = params.get('id');
      if (Id) {
        this.getDiplomaDetails(Id);
      }
    });

  }

  getDiplomaDetails(id: string) {
    this.loading.set(true)
    this.error.set(null);
    return this._diplomasService.getDiplomaByID(id).pipe(
      takeUntilDestroyed(this._destroyRef),
      catchError((err)=>{
        this.error.set(err.error?.message ?? 'Failed to load');
        return EMPTY;
      }),
      finalize(()=> {
        this.loading.set(false)
        this._header.set(`${this.diploma()?.title} Exams`, LucideBookOpenCheck);
      })
    ).subscribe({
      next: (res) => {
        this.diploma.set(res.payload.diploma);
        this.exams.set(res.payload.diploma.exams);
      }
    });
  }
}
