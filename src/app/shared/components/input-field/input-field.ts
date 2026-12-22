import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ControlValueAccessor, FormControl } from '@angular/forms';

type HtmlInputType =
  | 'button' | 'checkbox' | 'color' | 'date' | 'datetime-local' | 'email'
  | 'file' | 'hidden' | 'image' | 'month' | 'number' | 'password' | 'radio'
  | 'range' | 'reset' | 'search' | 'submit' | 'tel' | 'text' | 'time'
  | 'url' | 'week';

@Component({
  imports: [],
  selector: 'app-input-field',
  styleUrl: './input-field.css',
  templateUrl: './input-field.html',
})
export class InputField implements ControlValueAccessor{

  readonly _destroyRef = inject(DestroyRef)
  readonly inputId = input.required<string>()
  readonly data =  new FormControl<number|null>(null)

  readonly isDisabled = signal<boolean>(false)
  readonly inputType = input<HtmlInputType>('text')
  

  private onChanges : ((value : any)=> void) = ()=>{}
  private onTouch : (()=> void) = ()=>{}

  constructor() {
    this.data.valueChanges.pipe(
      takeUntilDestroyed(this._destroyRef)
    )
    .subscribe((value) => this.onChanges(value))
  }

  writeValue(obj: any): void {
    this.data.setValue(obj , {emitEvent:false})
  }
  registerOnChange(fn: any): void {
    this.onChanges = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }

  markAsTouched(){
    this.onTouch();
  }
}
