import { Component, OnInit } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { AllValidations } from './validations/allValidations';

@Component({
  selector: 'my-app',
  template: `
    <div class="comp" style="height:500px;">
      <div class="color-it">
        <h2>Parent component</h2>
        <child-comp [validators]="allValidators[0]" ></child-comp>
      </div>
    </div>
  `,
})
export class AppComponent implements OnInit {
  allValidators: ValidatorFn[] = [];
  templateSchema = {
    customValidations: [
      {
        name: 'minLengthValidation',
        args: [
          {
            minLength: 5,
          },
        ],
      },
    ],
  };

  ngOnInit() {
    //All validator functions are added to an array and passed as input property to the
    //child component
    let func = AllValidations.returnvalidationFunction('minLengthValidation', [
      5,
    ]);
    this.allValidators.push(func);
    console.log(func);
  }
}
