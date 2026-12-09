import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideCodeXml,
  LucideEllipsisVertical,
  LucideGraduationCap,
  LucideUserRound,
} from '@lucide/angular';

@Component({
  imports: [
    LucideCodeXml,
    LucideEllipsisVertical,
    LucideGraduationCap,
    LucideUserRound,
    RouterLink,
    RouterLinkActive,
  ],
  selector: 'app-aside',
  templateUrl: './aside.html',
})
export class Aside {
}
