import { Component, inject, signal } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Aside } from '../../features/aside/aside';
import { PageHeaderService } from './Services/page-header-service';

@Component({
  imports: [Aside, RouterOutlet, NgComponentOutlet],
  selector: 'app-main',
  templateUrl: './main.html',
})
export class Main {
  readonly _header = inject(PageHeaderService);
  readonly isAsideOpen = signal(false);

  toggleAside(): void {
    this.isAsideOpen.update((isOpen) => !isOpen);
  }

  closeAside(): void {
    this.isAsideOpen.set(false);
  }
}
