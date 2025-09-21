import { Component, Input, OnInit } from '@angular/core';
import { FieldLookupModel } from '../../lighthouse.component';

@Component({
    selector: 'lib-fields',
    templateUrl: './fields.component.html',
    styleUrls: ['./fields.component.css'],
    standalone: false
})
export class FieldsComponent implements OnInit {
  @Input() fields: FieldLookupModel[] | undefined;


  constructor() { }

  ngOnInit(): void {
  }

}
