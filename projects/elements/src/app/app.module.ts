import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { Injector, NgModule } from '@angular/core';
import { createCustomElement } from '@angular/elements';
import { BrowserModule } from '@angular/platform-browser';
import { LightHouseComponent, LightHouseModule } from 'projects/lighthouse/src/public-api';

@NgModule({ imports: [BrowserModule,
        LightHouseModule], providers: [provideHttpClient(withInterceptorsFromDi())] })
export class AppModule {
  /**
   * Creates an instance of app module.
   * 
   * @param injector An object represent Injector
   */
  constructor(private injector: Injector) {
  }
  
  /**
   * Do bootstrap, try createCustomElement where customElements define as blob-lighthouse
   */
  ngDoBootstrap() {
    try{
      const element = createCustomElement(LightHouseComponent, { injector: this.injector });
      customElements.define("blob-lighthouse", element);
    }
    catch {
      //If creating and defining the element fails, its because it has been registered by other LightHouseBlob
      //We then need to do a reload of the page.. Not optimal, but at least it works..
      location.reload();
    }
  }
}
