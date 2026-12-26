import { Component, output } from '@angular/core';
import {  LucideTriangleExclamationPoint } from '@lucide/angular';

@Component({
  imports: [LucideTriangleExclamationPoint],
  selector: 'app-delete-account',
  styleUrl: './delete-account.css',
  templateUrl: './delete-account.html',
})
export class DeleteAccount {
  readonly closed = output<void>();
  readonly confirmed = output<void>();

  closeOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }
}
