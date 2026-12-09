import { Component, inject, OnInit } from '@angular/core';
import { PageHeaderService } from '../../layout/main/Services/page-header-service';
import { LucideGraduationCap } from '@lucide/angular';

@Component({
  selector: 'app-diplomas',
  templateUrl: './diplomas.html',
})
export class Diplomas implements OnInit {
  private readonly _header = inject(PageHeaderService);

  ngOnInit(): void {
    this._header.set('Diplomas', LucideGraduationCap);
  }
}