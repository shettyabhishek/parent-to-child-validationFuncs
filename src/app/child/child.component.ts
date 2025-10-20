import { Component, OnInit, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ValidatorFn } from '@angular/forms';

@Component({
  selector: 'child-comp',
  template: `<input [formControl]="inputControl" />
    <div *ngIf="inputControl.errors?.minLengthError">
      {{ inputControl.errors.minLengthError }}
    </div>
  `,
  styles: [
    `
  .child{
    border: 5px solid #c4e6ff;
    border-radius: 10px;
    background-color: #C3E4BD;
    height: 100px;
  }
  `,
  ],
})
export class ChildComponent implements OnInit {
  @Input() validators!: ValidatorFn;
  inputControl!: FormControl;

  constructor() {}

  ngOnInit() {
    this.inputControl = new FormControl('', this.validators);
  }
}
