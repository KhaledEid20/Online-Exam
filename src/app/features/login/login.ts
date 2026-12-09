import {Component, DestroyRef, inject} from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import { LucideX} from '@lucide/angular';
import { AuthService } from '../../core/auth/auth-service';
import { catchError, EMPTY, Subscription } from 'rxjs';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  imports: [FormsModule, MatFormFieldModule, MatInputModule, LucideX, ReactiveFormsModule , RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  private _authService = inject(AuthService)
  private fb = inject(FormBuilder)
  private readonly _destroyRef = inject(DestroyRef);
  loginForm = this.fb.group({
    username:["" , [Validators.required]],
    password : ["" , [Validators.required , Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/)]]
  })

submit(){
  if(this.loginForm.invalid){
    this.loginForm.markAllAsTouched();
    return;
  }

  let data = {
    username : this.loginForm.value.username!,
    password : this.loginForm.value.password!
  }
  const $loginSub = this._authService.Login(data).pipe(
    takeUntilDestroyed(this._destroyRef),
    catchError((err: HttpErrorResponse) => {
        console.error(err);
        return EMPTY;
      })
  );

  $loginSub.subscribe({
    next: (res) => {
      console.log("login Succeeded", res);
      this.loginForm.reset();
      this.loginForm.markAsUntouched();
      localStorage.setItem('token', res.payload.token);
      localStorage.setItem('UserInfo', JSON.stringify(res.payload.user));
    }
  });
}
}