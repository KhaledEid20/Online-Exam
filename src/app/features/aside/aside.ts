import { Component, OnInit } from '@angular/core';
import { OnSameUrlNavigation, RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideCodeXml,
  LucideEllipsisVertical,
  LucideGraduationCap,
  LucideUserRound,
} from '@lucide/angular';
import { parseUserData } from '../../shared/helper/localstorage.helper';
import { UserData } from './interfaces/user-data';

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
export class Aside implements OnInit {
  public UserInfo:UserData|null=null;
  ngOnInit(): void {
    this.UserInfo = parseUserData();
  }

  
}
