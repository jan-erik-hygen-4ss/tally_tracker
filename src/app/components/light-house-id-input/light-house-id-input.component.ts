import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Guid } from 'projects/lighthouse/src/lib/models/Guid';

@Component({
    selector: 'app-light-house-id-input',
    templateUrl: './light-house-id-input.component.html',
    styleUrls: ['./light-house-id-input.component.css'],
    standalone: false
})
export class LightHouseIdInputComponent implements OnInit {

  @Output() lightHouseIdSet = new EventEmitter<string>();
  lightHouseIdInput: string = '';
  lightHouseIdIsSet: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  clearId(){
    this.lightHouseIdInput = '';
    this.lightHouseIdSet.emit(this.lightHouseIdInput);
    this.lightHouseIdIsSet = false;
  }
  setId(){
    this.lightHouseIdSet.emit(this.lightHouseIdInput);
    this.lightHouseIdIsSet = true;
  }
  generateId() {
    this.lightHouseIdInput = Guid.newGuid();
    this.lightHouseIdSet.emit(this.lightHouseIdInput);
    this.lightHouseIdIsSet = true;
  }
}
