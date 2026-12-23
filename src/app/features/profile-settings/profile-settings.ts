import { Component, computed, inject } from '@angular/core';
import { InputField } from '../../shared/components/input-field/input-field';
import { MatOption } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { COUNTRIES, Country } from '../../shared/helper/classes/Countries';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { parseUserData } from '../../shared/helper/localstorage.helper';

@Component({
  imports: [InputField, MatOption, MatFormFieldModule, MatSelectModule, ReactiveFormsModule],
  selector: 'app-profile-settings',
  styleUrl: './profile-settings.css',
  templateUrl: './profile-settings.html',
})
export class ProfileSettings {

  readonly countries : Country[] = COUNTRIES;

  readonly User = computed(() => parseUserData())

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

}
