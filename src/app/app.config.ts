import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAuth } from 'angular-auth-oidc-client';
import { authInterceptor } from './core/auth/auth.interceptor';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAuth({
      config: {
        authority: 'https://cognito-idp.ap-south-1.amazonaws.com/ap-south-1_01mKHjn0Y',
        redirectUrl: 'https://d1ovqobo72b007.cloudfront.net/',
        clientId: '88com5o2fg2b1vrqge85jbf3m',
        scope: 'phone openid email',
        responseType: 'code',
        postLogoutRedirectUri: 'https://d1ovqobo72b007.cloudfront.net/',
      },
    }),
  ],
};
