import { Component, inject } from '@angular/core';
import { PageHeaderService } from '../../layout/main/Services/page-header-service';
import { LucideUserRound } from '@lucide/angular';

@Component({
  selector: 'app-accounts-settings',
  templateUrl: './accounts-settings.html',
})
export class AccountsSettings {
    private readonly _header = inject(PageHeaderService);

  ngOnInit(): void {
    this._header.set('Account Settings', LucideUserRound );
  }
}
