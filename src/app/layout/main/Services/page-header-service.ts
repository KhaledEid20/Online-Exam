import { Service, signal } from '@angular/core';
import { LucideIcon } from '@lucide/angular';

@Service()
export class PageHeaderService {
    readonly title = signal('');
    readonly icon = signal<LucideIcon | null>(null);

    set(title : string , icon : LucideIcon){
        this.title.set(title);
        this.icon.set(icon);
    }

}
