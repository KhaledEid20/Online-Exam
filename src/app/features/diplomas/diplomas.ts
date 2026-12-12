import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PageHeaderService } from '../../layout/main/Services/page-header-service';
import { LucideGraduationCap } from '@lucide/angular';
import { DiplomaCard } from './Components/diploma-card/diploma-card';
import { DiplomasService } from './services/diplomas-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Daum } from './interfaces/diplomas-data';
import { catchError, defer, EMPTY, filter, finalize, Subject, switchMap, tap } from 'rxjs';
import { ScrollObserver } from '../../shared/directives/scroll-observer';

@Component({
  selector: 'app-diplomas',
  templateUrl: './diplomas.html',
  imports: [DiplomaCard , ScrollObserver],
})
export class Diplomas implements OnInit {
  private readonly _header = inject(PageHeaderService);
  private _diplomasService = inject(DiplomasService)
  private _destroyRef = inject(DestroyRef)
  private readonly request$ = new Subject<{reset : boolean}>();

  private readonly pageSize = 6;
  pageCount=0;

  readonly items = signal<Daum[]>([])
  readonly loading = signal(false)
  readonly hasMore = signal(false)
  readonly error = signal<string | null>(null)

  constructor() {
    this.request$.pipe(
      filter(({reset}) => reset || (!this.loading() && this.hasMore())),
      switchMap(({reset})=>
        defer(()=>{
          if(reset){
            this.pageCount = 0;
            this.items.set([]);
            this.hasMore.set(true);
          }
          this.loading.set(true);
          this.error.set(null);
          return this._diplomasService.getAllDiplomas(this.pageCount + 1 , this.pageSize).pipe(
            tap((res)=>{
              this.pageCount++;
              this.items.update((prev)=> [...prev , ...res.payload.data])
              this.hasMore.set(this.pageCount < res.payload.metadata.totalPages)
            }),
            catchError((err:any)=>{
              this.error.set(err.error?.message ?? 'Failed to load');
              return EMPTY;
            }),
            finalize(()=> {
              this.loading.set(false)
              console.log("loading" ,this.loading())
              console.log("hasMore" ,!this.hasMore())
              console.log("error" ,!!this.error())
            })
          )
        })
      ),
      takeUntilDestroyed(this._destroyRef),
    )
    .subscribe();
  }

  ngOnInit(): void {
    this._header.set('Diplomas', LucideGraduationCap);
    this.loadDiplomas();
    if(this.error()){
      console.log (this.error());
    }
  }

  loadDiplomas(){
    this.request$.next({reset : true})
  }
  loadMoreDiplomas(){
    this.request$.next({reset : false})
  }
}