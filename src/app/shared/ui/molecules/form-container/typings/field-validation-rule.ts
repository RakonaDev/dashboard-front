import { ValidationType } from "./validation-type";

export interface FieldValidationRule {
  type: ValidationType;
  value?: number | string;
  message?: string;
}