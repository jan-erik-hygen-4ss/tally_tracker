import { CUSTOM_ELEMENTS_SCHEMA, InjectionToken, NgModule } from '@angular/core';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { LighthouseHostComponent } from './components/lighthouse-host/lighthouse-host.component';
import { LightHouseModule } from 'projects/lighthouse/src/public-api';
import { FormsModule } from '@angular/forms';
import { TokenInterceptorService } from './HttpInterceptor';
import { TokenInputComponent } from './components/token-input/token-input.component';
import { FourinsightComponentsModule } from '@4subsea/fourinsight-components';
import { LightHouseIdInputComponent } from './components/light-house-id-input/light-house-id-input.component';

export const MSAL_INTERCEPTOR_CONFIG = new InjectionToken('msal_interceptor_config');
export declare type ProtectedResourceScopes = {
  httpMethod: string;
  scopes: Array<string>;
};
export declare type MsalInterceptorConfiguration = {
  protectedResourceMap: Map<string, Array<string | ProtectedResourceScopes> | null>;
};
export function MSALInterceptorConfigFactory(): MsalInterceptorConfiguration {
  return {
    protectedResourceMap: new Map([
      ['https://graph.microsoft.com/v1.0/me', ['user.read']],
      ['https://4insight-internal-api-test.4subsea.net/api/v1-internal', ['https://4subseaid.onmicrosoft.com/4insight-api-dev/access_api'] ]
    ])
  }
}
@NgModule({ schemas: [CUSTOM_ELEMENTS_SCHEMA],
    declarations: [
        AppComponent,
        WelcomeComponent,
        LighthouseHostComponent,
        TokenInputComponent,
        LightHouseIdInputComponent
    ],
    bootstrap: [AppComponent], imports: [FormsModule,
        BrowserModule,
        AppRoutingModule,
        LightHouseModule,
        FourinsightComponentsModule], providers: [{
            provide: HTTP_INTERCEPTORS,
            useClass: TokenInterceptorService,
            multi: true
        },
        {
            provide: MSAL_INTERCEPTOR_CONFIG,
            useFactory: MSALInterceptorConfigFactory
        }, provideHttpClient(withInterceptorsFromDi())] })
export class AppModule { }
