import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthApiService } from '../data-access/auth-api.service';
import { LoginCredentials } from '../data-access/auth.models';
import { FormContainer } from '../../../shared/ui/molecules/form-container/form-container';
import { FormFieldConfig } from '../../../shared/ui/molecules/form-container/typings/form-field-config';
import { APP_ROUTE_PATHS } from '../../../core/routes';

@Component({
  selector: 'app-login',
  imports: [FormContainer],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  readonly fields: FormFieldConfig[] = [
    {
      name: 'email',
      label: 'Correo electronico',
      type: 'email',
      placeholder: 'tu@empresa.com',
      autocomplete: 'email',
      hint: 'Usa el correo registrado en tu cuenta.',
      validations: [
        { type: 'required', message: 'El correo es obligatorio.' },
        { type: 'email', message: 'Ingresa un correo valido.' },
      ],
      wrapperClass: 'login-form__field',
      inputClass: 'login-form__input',
      errorClass: 'login-form__error-text',
    },
    {
      name: 'password',
      label: 'Contrasena',
      type: 'password',
      placeholder: 'Ingresa tu contrasena',
      autocomplete: 'current-password',
      validations: [
        { type: 'required', message: 'La contrasena es obligatoria.' },
        { type: 'minLength', value: 8, message: 'La contrasena debe tener al menos 8 caracteres.' },
      ],
      wrapperClass: 'login-form__field',
      inputClass: 'login-form__input',
      errorClass: 'login-form__error-text',
    },
  ];

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal('');

  private readonly authApiService = inject(AuthApiService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);

  handleLogin(formValue: Record<string, string>): void {
    if (this.isSubmitting()) {
      return;
    }

    this.errorMessage.set('');
    this.isSubmitting.set(true);

    const credentials: LoginCredentials = {
      email: (formValue['email'] ?? '').trim(),
      password: formValue['password'] ?? '',
    };

    this.authApiService
      .login(credentials)
      .pipe(
        finalize(() => this.isSubmitting.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          void this.router.navigateByUrl(`/${APP_ROUTE_PATHS.dashboard}`);
        },
        error: (error: unknown) => {
          this.errorMessage.set(this.resolveErrorMessage(error));
        },
      });
  }

  private resolveErrorMessage(error: unknown): string {
    if (!(error instanceof HttpErrorResponse)) {
      return 'No se pudo iniciar sesion. Intenta nuevamente.';
    }

    if (typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    if (error.error && typeof error.error === 'object' && 'message' in error.error) {
      const message = error.error['message'];

      if (typeof message === 'string' && message.trim()) {
        return message;
      }
    }

    if (error.status === 0) {
      return 'No fue posible conectar con el servidor.';
    }

    if (error.status === 401) {
      return 'Credenciales invalidas.';
    }

    return 'No se pudo iniciar sesion. Intenta nuevamente.';
  }
}
