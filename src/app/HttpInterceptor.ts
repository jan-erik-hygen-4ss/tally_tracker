import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MsalInterceptorConfiguration, MSAL_INTERCEPTOR_CONFIG } from './app.module';


@Injectable({ providedIn: 'root' })

export class TokenInterceptorService implements HttpInterceptor {
  constructor(
    @Inject(MSAL_INTERCEPTOR_CONFIG) private msalInterceptorConfig: MsalInterceptorConfiguration
) {}
  /**
   * Token of token interceptor service
   */
  static token = "";

  /**
   * Intercepts token interceptor service.
   * Getting access to 4insight data checking for correct URL
   * if URL is correct Authorization header is set with the value Bearer token
   * obtain from lighthouse-host component.
   *
   * @param req An object represent HttpRequest
   * @param next An object represent HttpHandler
   * @returns intercept
   */
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log("############### Interceptor ");
    const scopes = this.getScopesForEndpoint(req.url);

    if (req.url.indexOf('4insight') > 0 || req.url.indexOf(':63501') > 0 || scopes != null) {
      console.log("############### Adding Bearer token in interceptor ");
      const headers = req.headers.set("Authorization", `Bearer ${TokenInterceptorService.token}`);
      const requestClone = req.clone({ headers });
      return next.handle(requestClone);
    }
    return next.handle(req);
  }


    /**
     * Looks up the scopes for the given endpoint from the protectedResourceMap
     * @param endpoint Url of the request
     * @returns Array of scopes, or null if not found
     *
     */
     private getScopesForEndpoint(endpoint: string): Array<string>|null {
      const protectedResourcesArray = Array.from(this.msalInterceptorConfig.protectedResourceMap.keys());
      const keyMatchesEndpointArray = protectedResourcesArray.filter(key => {
          return this.matchPattern(key, endpoint);
      });

      // Process all protected resources and send the first matched resource
      if (keyMatchesEndpointArray.length > 0) {
          const keyForEndpoint = keyMatchesEndpointArray[0];
          if (keyForEndpoint) {
              let st = this.msalInterceptorConfig.protectedResourceMap.get(keyForEndpoint);

              return st as any as string[];
          }
      }

      return null;
  }
  private matchPattern (pattern: string, input: string) {
    /**
     * Wildcard support: https://stackoverflow.com/a/3117248/4888559
     * Queries: replaces "?" in string with escaped "\?" for regex test
     */
    var regex = new RegExp(pattern.replace(/\*/g, "[^ ]*").replace(/\?/g, "\\\?"));
    return regex.test(input);
};
}
