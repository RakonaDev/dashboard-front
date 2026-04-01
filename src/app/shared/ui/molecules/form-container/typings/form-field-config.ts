import { CssClassValue } from "../../../atoms/forms/input/input";
import { Type } from "@angular/core";
import { FieldValidationRule } from "./field-validation-rule";

export interface FormFieldConfig {
  name: string;
  label: string;
  icon?: Type<unknown>;
  type?: string;
  placeholder?: string;
  autocomplete?: string;
  hint?: string;
  initialValue?: string;
  validations?: FieldValidationRule[];
  wrapperClass?: CssClassValue;
  labelClass?: CssClassValue;
  inputClass?: CssClassValue;
  hintClass?: CssClassValue;
  errorClass?: CssClassValue;
}