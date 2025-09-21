import { NgModule } from '@angular/core';
import { LightHouseComponent } from './lighthouse.component';
import { UserComponent } from './components/user/user.component';
import { FieldsComponent } from './components/fields/fields.component';
import { CommonModule } from '@angular/common';
import { FourinsightComponentsModule } from '@4subsea/fourinsight-components';



@NgModule({
  declarations: [
    LightHouseComponent,
    UserComponent,
    FieldsComponent
  ],
  imports: [
    CommonModule,
    FourinsightComponentsModule
  ],
  exports: [
    LightHouseComponent
  ]
})
export class LightHouseModule { }
