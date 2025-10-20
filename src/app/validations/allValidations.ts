import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class AllValidations {
  public static returnvalidationFunction(
    functionName: string,
    args: any[]
  ): ValidatorFn | null {
    let funcName: ValidatorFn = null;
    switch (functionName) {
      case 'minLengthValidation':
        funcName = this.minLengthValidation(args[0]);
        break;
    }
    return funcName;
  }

  //All custom functions defined here
  public static minLengthValidation = (min: number) => {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (value && value.length < 5) {
        return { minLengthError: 'Minimum 5 characters required' };
      }
      return null;
    };
  };
}
