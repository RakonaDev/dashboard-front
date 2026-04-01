import { CommonModule } from '@angular/common';
import { Component, forwardRef, Injector, input, OnInit, Type } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, NgControl } from '@angular/forms';
import { LucideEye, LucideEyeOff } from '@lucide/angular';

export type ValidationMessages = Record<string, string>;
export type CssClassValue = string | string[] | Record<string, boolean>;

@Component({
  selector: 'app-input',
  imports: [CommonModule, FormsModule],
  templateUrl: './input.html',
  styleUrl: './input.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Input),
      multi: true,
    },
  ],
})
export class Input implements ControlValueAccessor, OnInit {
  readonly id = input<string>('');
  readonly name = input<string>('');
  readonly label = input<string>('');
  readonly icon = input<Type<unknown> | null>(null);
  readonly type = input<string>('text');
  readonly placeholder = input<string>('');
  readonly autocomplete = input<string>('off');
  readonly hint = input<string>('');
  readonly required = input<boolean>(false);
  readonly validationMessages = input<ValidationMessages>({});
  readonly control = input<AbstractControl | null>(null);
  readonly wrapperClass = input<CssClassValue>('');
  readonly labelClass = input<CssClassValue>('');
  readonly inputClass = input<CssClassValue>('');
  readonly hintClass = input<CssClassValue>('');
  readonly errorClass = input<CssClassValue>('');

  value = '';
  isDisabled = false;
  showPassword = false;
  readonly eyeIcon = LucideEye;
  readonly eyeOffIcon = LucideEyeOff;
  private ngControl: NgControl | null = null;

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private readonly injector: Injector) {}

  ngOnInit(): void {
    this.ngControl = this.injector.get(NgControl, null, {
      self: true,
      optional: true,
    });

    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  get resolvedControl(): AbstractControl | null {
    return this.control() ?? this.ngControl?.control ?? null;
  }

  get shouldShowErrors(): boolean {
    const control = this.resolvedControl;

    return !!control?.invalid && !!(control.touched || control.dirty);
  }

  get isPasswordField(): boolean {
    return this.type() === 'password';
  }

  get resolvedInputType(): string {
    if (!this.isPasswordField) {
      return this.type();
    }

    return this.showPassword ? 'text' : 'password';
  }

  get errorMessages(): string[] {
    const control = this.resolvedControl;
    const errors = control?.errors;

    if (!errors) {
      return [];
    }

    const customMessages = this.validationMessages();

    return Object.keys(errors).map((errorKey) => {
      const customMessage = customMessages[errorKey];

      if (customMessage) {
        return customMessage;
      }

      return this.buildDefaultMessage(errorKey, errors[errorKey]);
    });
  }

  writeValue(value: string | null): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;

    this.value = target.value;
    this.onChange(target.value);
  }

  handleBlur(): void {
    this.onTouched();
    this.resolvedControl?.markAsTouched();
  }

  togglePasswordVisibility(): void {
    if (this.isDisabled || !this.isPasswordField) {
      return;
    }

    this.showPassword = !this.showPassword;
  }

  private buildDefaultMessage(errorKey: string, errorValue: unknown): string {
    switch (errorKey) {
      case 'required':
        return 'Este campo es obligatorio.';
      case 'email':
        return 'Ingresa un correo valido.';
      case 'minlength':
        return `Debe tener al menos ${(errorValue as { requiredLength: number }).requiredLength} caracteres.`;
      case 'maxlength':
        return `Debe tener maximo ${(errorValue as { requiredLength: number }).requiredLength} caracteres.`;
      case 'min':
        return `El valor minimo es ${(errorValue as { min: number }).min}.`;
      case 'max':
        return `El valor maximo es ${(errorValue as { max: number }).max}.`;
      case 'pattern':
        return 'El formato ingresado no es valido.';
      default:
        return 'El valor ingresado no es valido.';
    }
  }
}

