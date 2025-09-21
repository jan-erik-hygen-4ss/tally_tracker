import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LighthouseHostComponent } from './components/lighthouse-host/lighthouse-host.component';
import { WelcomeComponent } from './components/welcome/welcome.component';

/**
 * Routes to specify components
 */
const routes: Routes = [
  { path: '', component: WelcomeComponent},
  { path: 'lighthouse', component: LighthouseHostComponent}
];

/**
 * Specify ng module
 */
@NgModule({
  imports: [RouterModule.forRoot(routes, {useHash: true})],
  exports: [RouterModule]
})

export class AppRoutingModule { }
