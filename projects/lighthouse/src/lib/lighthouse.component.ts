import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { Observable } from 'rxjs';
import { Guid } from './models/Guid';
import { LightHouseDisplayContext } from './models/LightHouseDisplayContext';

@Component({
    selector: 'blob-lighthouse',
    templateUrl: './lighthouse.component.html',
    styles: [],
    standalone: false
})
export class LightHouseComponent implements OnInit {

  /**
   * Input sharedHttp of light house component
   */
  @Input() sharedHttp: HttpClient | undefined;

  /**
   * Input of what context the LightHouse is displayed in.
   */
  @Input() context: LightHouseDisplayContext | undefined;

  /**
   * Input of the LightHouseId passed on from 4insight.
   * Unique identifier for a publiblished LightHouse, generated in 4insight
   */
  @Input() lightHouseId: Guid | undefined;

  /**
   * Default, when initializing the LightHouseBlob, 4insight will show a spinner
   * This spinner will be kept spinning until showSpinner.emit(false) is triggered by
   * your LightHouse. This way you can load any initial data seemless without presenting another spinner
   */
  @Output() showSpinner = new EventEmitter<boolean>();

  @Output() protectResources = new EventEmitter<Map<string, Array<string> | null>>();

  /**
   * Callback to use to enable pageload tracking
   */
  @Output() loadCompleted = new EventEmitter();

  /**
   * Callback to request specific Y placement of the fullscreen icon.
   * This is relevant if the lighthouse have tabs or other containers that will visually crash with the default 36px from top.
   * You can call this from your lighthouse, ex in ngoninit. like this: this.fullscreenIconY.emit(100);
   * THIS MIGHT GET IMPLEMENTED IN 4insight
   */
  // @Output() fullscreenIconY = new EventEmitter<number>();

  /**
   * Input data of light house component with the specific payload from 4insight
   * @depricated  after adding the context-input. Use context instead
   */
  @Input() data: any;

  user: UserInfo | undefined;
  fields: FieldLookupModel[] | undefined;

  /**
   * If you need to pass the authorization header containing Bearertoken to any other endpoint than the
   * default 4insight-api endpoints, you need to set up a resourcemap with url and scopes.
   * This is just an example to show the syntax, and this example will give runtime exception due to external CORS policy.
   *
   *  resourceMap = new Map([
   *   ['https://flextrack-test-gw.4subsea.net/api/', ['https://4subseaid.onmicrosoft.com/4insight-api-dev/access_api'] ]
   * ]);
   *
   */
  resourceMap: Map<string, Array<string> | null> | undefined;

  /**
   * Creates an instance of light house component.
   *
   * @param http An object represent HttpClient
   */
  constructor(private http: HttpClient) { }

  ngOnInit(): void { 
  }

  /**
   * On changes basic change from a previous to a new value for a single property on a directive instance.
   * Passed as a value in a SimpleChanges object to the ngOnChanges hook.
   * @param changes An object represent SimpleChanges
   */
  ngOnChanges(changes: SimpleChanges): void {
    /**
     * If the changes coming in is the sharedHttp HttpClient, we need to store it as our own
     * for use against any backend-requests needing the accesstoken from 4insight attached
     */
    if (changes.sharedHttp && changes.sharedHttp.isFirstChange() && changes.sharedHttp.currentValue) {
      this.http = this.sharedHttp as HttpClient;

      /**
       * If you have set up resourceMap, it is posted thru the eventemitter
       */
      if(this.resourceMap){
        this.protectResources.emit(this.resourceMap);

        /**
        * If the resourceMap had been initialized as the example above, the following call would
        * get the Authorization header with the 4insight Bearer token
        *
        * this.invokeGet('https://flextrack-test-gw.4subsea.net/api/v1/fields').subscribe(data => {
        * });
        *
        */
      }

      /** This line of code should be removed before your LightHouseBlob enters production
       * It is only here so you can see how the LightHouse will delay showing itself until
       * any setup is performed
       */
      setTimeout( () => { this.showSpinner.emit(false); }, 3000 );
    }
  }

  /**
   * This function is only part of demo-code, and should not be part of your production-ready LightHouseBlob
   *
   * Gets fields call the user URL and assigin current user to as unknown as UserInfo
   * also call filed url to featch data into
   */
  getDemoData(){
    this.invokeGet('https://4insight-internal-api-test.4subsea.net/api/v1-internal/users/external_user_info').subscribe(data => {
      this.user = data as unknown as UserInfo;
    });
    this.invokeGet('https://4insight-internal-api-test.4subsea.net/api/v1-internal/Fields').subscribe(data => {
      this.fields = data;
    });
  }

  /**
   * This function is only part of demo-code, and should not be part of your production-ready LightHouseBlob
   */
  invokeGet(apiUrl: string): Observable<any[]> {
    return this.http.get<any>(`${apiUrl}`).pipe();
  }
}

/**
 * This model is only part of demo-code, and should not be part of your production-ready LightHouseBlob
 *
 * User info model
 */
export class UserInfo{
  name: string | undefined;
  email: string | undefined;
  organizationName: string | undefined;
  organizationId: string | undefined;
  userId: string | undefined;
  userIdHashed: string | undefined;
  createdAt: number | undefined;
}
/**
 * This model is only part of demo-code, and should not be part of your production-ready LightHouseBlob
 *
 * Field lookup model
 */
export class FieldLookupModel {
  entityId: string | undefined;
  title: string | undefined;
  wellTrackEntityId: string | undefined;
  flexTrackEntityId: string | undefined;
  region: string | undefined;
  averageWaterDepth: number | undefined;
  organizationId: string | undefined;
  organizationTitle: string | undefined;
}

