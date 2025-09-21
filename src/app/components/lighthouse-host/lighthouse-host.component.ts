import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { LightHouseContext } from 'projects/lighthouse/src/lib/models/LightHouseContext';
import { LightHouseDisplayContext } from 'projects/lighthouse/src/lib/models/LightHouseDisplayContext';
import { MsalInterceptorConfiguration, MSAL_INTERCEPTOR_CONFIG } from 'src/app/app.module';
import { TokenInterceptorService } from 'src/app/HttpInterceptor';

@Component({
    selector: 'app-lighthouse-host',
    templateUrl: './lighthouse-host.component.html',
    styleUrls: ['./lighthouse-host.component.css'],
    standalone: false
})
export class LighthouseHostComponent implements OnInit {
  context: LightHouseDisplayContext | undefined;
  showSpinner: boolean = true;
  lightHouseId: string | undefined;
  /**
   * Creates an instance of lighthouse host component.
   *
   * @param httpClient An object represent HttpClient
   */
  constructor(@Inject(MSAL_INTERCEPTOR_CONFIG) private msalInterceptorConfig: MsalInterceptorConfiguration,
        public httpClient: HttpClient, private changeDetectorRef: ChangeDetectorRef) { }

  ngOnInit(): void {
    console.log(`In LightHouseComponent, token is: ${TokenInterceptorService.token}`);
    this.context = new LightHouseDisplayContext(LightHouseContext.Well, 'entityTitle', '06154b2e-1638-4a05-99d3-a885d68a0b04', 'theFieldTitle', 'fieldEntityId');
  }

  showSpinnerEvent(showSpinner: boolean) {
    this.showSpinner = showSpinner;
  }
  protectResourcesRequested(resourceMap: any){
    let theMap = resourceMap;
    if(theMap){

      theMap.forEach((value:string[], key: string)=> {
        if(!this.msalInterceptorConfig.protectedResourceMap.has(key)){
          console.log(`Intercepting ${key}`);
          this.msalInterceptorConfig.protectedResourceMap.set(key, value);
        }
        else{
          let postedValues = theMap.get(key) as string[];
          let existingValues = this.msalInterceptorConfig.protectedResourceMap.get(key) as string[];
          let foundChanges = false;
          postedValues.forEach(pval => {
            if(!existingValues.find(x => x === pval)){
              existingValues.push(pval);
              foundChanges = true;
            }
          });
          if(foundChanges){
            this.msalInterceptorConfig.protectedResourceMap.set(key, existingValues);
          }
        }
      });
    }
  }
  ngAfterViewChecked(): void {
    this.changeDetectorRef.detectChanges();
  }
  lightHouseIdSet(event: string){
    this.lightHouseId = event;
  }
}
