import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { CssClassValue, Input as AppInput, ValidationMessages } from '../../atoms/forms/input/input';
import { ValidationType } from './typings/validation-type';
import { FormFieldConfig } from './typings/form-field-config';
import { FieldValidationRule } from './typings/field-validation-rule';

@Component({
  selector: 'app-form-container',
  imports: [CommonModule, ReactiveFormsModule, AppInput],
  templateUrl: './form-container.html',
  styleUrl: './form-container.css',
})
export class FormContainer implements OnChanges {
  @Input() fields: FormFieldConfig[] = [];
  @Input() submitLabel = 'Enviar';
  @Input() initialValue: Record<string, string> = {};
  @Input() loading = false;
  @Input() formClass: CssClassValue = '';
  @Input() contentClass: CssClassValue = '';
  @Input() fieldsClass: CssClassValue = '';
  @Input() submitButtonClass: CssClassValue = '';

  @Output() submitted = new EventEmitter<Record<string, string>>();
  @Output() invalidSubmit = new EventEmitter<FormGroup>();

  form: FormGroup;
  submitAttempted = false;

  constructor(private readonly formBuilder: FormBuilder) {
    this.form = this.formBuilder.group({});
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['fields'] || changes['initialValue']) {
      this.buildForm();
    }
  }

  onSubmit(): void {
    this.submitAttempted = true;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.invalidSubmit.emit(this.form);
      return;
    }

    this.submitted.emit(this.form.getRawValue() as Record<string, string>);
  }

  getControl(fieldName: string): AbstractControl | null {
    return this.form.get(fieldName);
  }

  hasRequiredValidation(field: FormFieldConfig): boolean {
    return (field.validations ?? []).some((validation) => validation.type === 'required');
  }

  getValidationMessages(field: FormFieldConfig): ValidationMessages {
    return (field.validations ?? []).reduce<ValidationMessages>((messages, validation) => {
      if (!validation.message) {
        return messages;
      }

      messages[this.getAngularErrorKey(validation.type)] = validation.message;
      return messages;
    }, {});
  }

  private buildForm(): void {
    const controls = this.fields.reduce<Record<string, FormControl>>((accumulator, field) => {
      accumulator[field.name] = this.formBuilder.control(
        this.initialValue[field.name] ?? field.initialValue ?? '',
        this.mapValidators(field.validations ?? []),
      );

      return accumulator;
    }, {});

    this.form = this.formBuilder.group(controls);
    this.submitAttempted = false;
  }

  private mapValidators(validations: FieldValidationRule[]): ValidatorFn[] {
    return validations
      .map((validation) => this.toValidator(validation))
      .filter((validator): validator is ValidatorFn => validator !== null);
  }

  private toValidator(validation: FieldValidationRule): ValidatorFn | null {
    switch (validation.type) {
      case 'required':
        return Validators.required;
      case 'email':
        return Validators.email;
      case 'minLength':
        return typeof validation.value === 'number' ? Validators.minLength(validation.value) : null;
      case 'maxLength':
        return typeof validation.value === 'number' ? Validators.maxLength(validation.value) : null;
      case 'min':
        return typeof validation.value === 'number' ? Validators.min(validation.value) : null;
      case 'max':
        return typeof validation.value === 'number' ? Validators.max(validation.value) : null;
      case 'pattern':
        return typeof validation.value === 'string' ? Validators.pattern(validation.value) : null;
      default:
        return null;
    }
  }

  private getAngularErrorKey(type: ValidationType): string {
    switch (type) {
      case 'minLength':
        return 'minlength';
      case 'maxLength':
        return 'maxlength';
      default:
        return type;
    }
  }

}
