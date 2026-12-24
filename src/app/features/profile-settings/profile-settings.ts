import { Component, computed, inject, signal } from '@angular/core';
import { InputField } from '../../shared/components/input-field/input-field';
import { MatOption } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { COUNTRIES, Country } from '../../shared/helper/classes/Countries';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { parseUserData } from '../../shared/helper/localstorage.helper';
import { LucidePencilLine } from '@lucide/angular';
import { EmailChange } from './components/email-change/email-change';
import { DeleteAccount } from './components/delete-account/delete-account';
import { ProfileService } from './Services/profile-service';
import { catchError, of } from 'rxjs';
import { Router } from '@angular/router';


@Component({
  standalone: true,
  imports: [InputField, MatOption, MatFormFieldModule, MatSelectModule, ReactiveFormsModule, LucidePencilLine, EmailChange, DeleteAccount],
  selector: 'app-profile-settings',
  styleUrl: './profile-settings.css',
  templateUrl: './profile-settings.html',
})
export class ProfileSettings {

  readonly countries : Country[] = COUNTRIES;

  readonly User = computed(() => parseUserData())

  readonly _profileService = inject(ProfileService)

  readonly changeEmailToggler = signal<boolean>(false);
  readonly deleteAccountToggler = signal<boolean>(false);
  readonly router = inject(Router)

  readonly fb = inject(FormBuilder);

  ProfileData = this.fb.group({
    country : ["EG" ,{}],
    firstName : [this.User()?.firstName ?? "" , []],
    lastName : [this.User()?.lastName ?? "" , []],
    username: [{ value: this.User()?.username ?? '', disabled: true }],
    email : [this.User()?.email ?? "" , {}],
    phone : [this.User()?.phone ?? "",[]]
  })

  private readonly countryIso = toSignal(this.ProfileData.controls.country.valueChanges , {
    initialValue : this.ProfileData.controls.country.value
  })

  readonly selected = computed(
    ()=> this.countries.find(c=> c.iso === this.countryIso()) ?? this.countries[0]
  );

  getFlag(iso : string){
    return `https://flagcdn.com/w40/${iso.toLowerCase()}.png`
  }

  changeEmail(){
    this.changeEmailToggler.set(true)
  }

  UpdateProfileData(){
    const data = {
      firstName : this.ProfileData.controls.firstName.value,
      lastName : this.ProfileData.controls.lastName.value,
      profilePhoto : "",
      phone : this.ProfileData.controls.phone.value
    }

    this._profileService.updateProfile(data).pipe(
      catchError(()=>{
        return of(null);
      })
    ).subscribe({
      next:(res)=>{
        if (!res?.payload?.user) {
          return;
        }

        localStorage.setItem('UserInfo', JSON.stringify(res.payload.user));
        this.router.navigate(['/main', 'diplomas']);
      }
    });
  }
  deleteTheAccount(){
    this.deleteAccountToggler.set(true);
  }

  confirmDeleteAccount(){
    this.deleteAccountToggler.set(false);
    this._profileService.deleteAccount().pipe(
      catchError(()=>{
        return of(null);
      })
    ).subscribe({
      next: (res)=>{
        console.log("account Deleted")
        this.router.navigate(['/auth' , 'login'])
      }
    })
  }
}
