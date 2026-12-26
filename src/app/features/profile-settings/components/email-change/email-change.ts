import { Component, DestroyRef, inject, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { InputField } from '../../../../shared/components/input-field/input-field';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgOtpInputComponent } from 'ng-otp-input';
import { AuthService } from '../../../../core/auth/auth-service';
import { ProfileService } from '../../Services/profile-service';

@Component({
  imports: [InputField, ReactiveFormsModule, NgOtpInputComponent],
  selector: 'app-email-change',
  styleUrl: './email-change.css',
  templateUrl: './email-change.html',
})
export class EmailChange {

  readonly closed = output<void>();
  readonly emailChanged = output<string | null>();
  readonly currentStep = signal<1 | 2>(1)

  readonly _profileService = inject(ProfileService)

  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);

  emailForm = this.fb.group(
    {
      email : ["" , [Validators.required , Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]]
    }
  )

  otpForm = this.fb.group({
    otp:['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  })

  nextStep(): void {
    if (this.currentStep() === 2) {
      this.validateOtp();
      return;
    }

    if (this.emailForm.invalid) {
      this.emailForm.markAllAsTouched();
      return;
    }

    this.sendOtp();
  }

  sendOtp(): void {
    this._profileService.emailUpdate({ newEmail: this.emailForm.controls.email.value })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.otpForm.reset();
          this.currentStep.set(2);
        },
        error: () => {
          this.emailForm.controls.email.setErrors({ server: true });
        },
      });
  }

  validateOtp(): void {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      return;
    }

    this._profileService.confirmCode({
      code: this.otpForm.controls.otp.value ?? '',
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.closed.emit();
          this.emailChanged.emit(this.emailForm.controls.email.value);
        },
        error: () => this.otpForm.controls.otp.setErrors({ invalidCode: true }),
      });
  }

  resendCode(): void {
    this.sendOtp();
  }

  closeOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }

}
