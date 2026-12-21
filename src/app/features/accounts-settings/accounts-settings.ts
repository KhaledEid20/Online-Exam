import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PageHeaderService } from '../../layout/main/Services/page-header-service';
import { LucideCircleUser , LucideLock , LucideLogOut } from '@lucide/angular';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LucideCircleUser, LucideLock, LucideLogOut],
  selector: 'app-accounts-settings',
  templateUrl: './accounts-settings.html',
})
export class AccountsSettings {
    private readonly _header = inject(PageHeaderService);

  ngOnInit(): void {
    this._header.set('Account Settings', LucideCircleUser );
  }
}
