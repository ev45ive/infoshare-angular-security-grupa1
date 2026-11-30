import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import {
  HttpContext,
  HttpContextToken,
  HttpErrorResponse,
  provideHttpClient,
  withInterceptors,
  withNoXsrfProtection,
  withXsrfConfiguration,
  HttpXsrfTokenExtractor,
  type HttpInterceptorFn,
} from '@angular/common/http';
import { catchError, retry, timeout, timer } from 'rxjs';
import { inject, resource } from '@angular/core';

const allowedOrigins = new Set([location.origin, 'https://api.example.com']);

// Jedyny endpoint, do którego interceptor dołącza fikcyjny token.
const demoBearer: HttpInterceptorFn = (req, next) => {
  const target = new URL(req.url, location.origin);

  // req.url.match(/???/)

  if (
    target.origin !==
    'http://127.0.0.1:4301' /* || target.pathname !== '/lab/interceptor/trusted' */
  ) {
    return next(req);
  }

  if (req.context.has(SKIP_AUTH)) return next(req);

  // if (url.origin === API_ORIGIN) {
  //   req = req.clone({
  //     withCredentials: true
  //   });
  // }

  return next(
    req.clone({
      setHeaders: {
        Authorization: 'Bearer fictional-demo-token',
      },
    }),
  );
};

/**
 * Disables auth for reqeust  
 */
const SKIP_AUTH = new HttpContextToken(() => false);

// http.post('/api/auth/refresh', {}, {
// context: new HttpContext().set(SKIP_AUTH, true),
//   withCredentials: true
// });

// Types - SETS
//  TOP - unknown (any?)

//   Food = Fruit | Vegetable | Meat
//   X = A & B // never

//  BOTTOM - never

function assertHttpError(error: unknown): asserts error is HttpErrorResponse {
  if (!(error instanceof HttpErrorResponse)) throw 'Not HTTP ERROR';
}

const errorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    timeout(5_000),
    retry({
      count: 3,
      delay(error: unknown, retryCount) {
        // if (!isHttpError(error)) throw error;

        error; // unknown
        assertHttpError(error);
        error; // HttpErrorResponse

        if (!RETRYABLE_HTTP_ERROR_CODES[error.status]) throw error;

        // if (error.status == 429 && error.headers.get('Retry-After'))
        //   return timer(error.headers.get('Retry-After'));

        return timer(500 * retryCount ** 2); // exponential backoff
      },
    }),
    catchError((error: unknown) => {
      // inject(TelemetryService).report()
      throw error;
    }),
  );

const RIDinterceptor: HttpInterceptorFn = (req, next) => {
  const modified = req.clone({
    setHeaders: {
      'X-Request-ID': crypto.randomUUID(),
    },
  });

  return next(modified);
};

// Dictionary of HTTP status codes considered transient and safe to retry.
const RETRYABLE_HTTP_ERROR_CODES: Readonly<Record<number, string>> = {
  0: 'No connection',
  // 408 Request Timeout - server timed out waiting for the request.
  408: 'Request Timeout',
  // 429 Too Many Requests - rate limit hit, retry after a backoff.
  429: 'Too Many Requests',
  // 500 Internal Server Error - unexpected server failure, may be temporary.
  500: 'Internal Server Error',
  // 502 Bad Gateway - upstream server returned an invalid response.
  502: 'Bad Gateway',
  // 503 Service Unavailable - server overloaded or in maintenance.
  503: 'Service Unavailable',
  // 504 Gateway Timeout - upstream server did not respond in time.
  504: 'Gateway Timeout',
};

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(
      withInterceptors([demoBearer]),

      withXsrfConfiguration({
        cookieName: 'g1_angular_xsrf',
        headerName: 'X-XSRF-TOKEN',
      }), // HttpXsrfTokenExtractor
      // withNoXsrfProtection()
    ),

    // withInterceptors([
    //   originInterceptor,
    //   telemetryInterceptor,
    //   errorInterceptor,
    //   authInterceptor,
    //   cookieInterceptor,
    //   retryInterceptor
    // ])
  ],
}).catch((error: unknown) => console.error(error));

// const xsrfInterceptor: HttpInterceptorFn = (req, next) => {
//   const token = inject(HttpXsrfTokenExtractor).getToken();

//   const sameOrigin = new URL(req.url, document.baseURI).origin === location.origin;

//   const mutating = !['GET', 'HEAD', 'OPTIONS'].includes(req.method);

//   if (sameOrigin && mutating && token) {
//     req = req.clone({
//       setHeaders: {
//         'X-XSRF-TOKEN': token,
//       },
//     });
//   }

//   return next(req);
// };

// const telemetryInterceptor: HttpInterceptorFn = (req, next) => {
//   const telemetry = inject(TelemetryService);
//   const started = performance.now();

//   return next(req).pipe(
//     tap({
//       next: event => {
//         if (event instanceof HttpResponse) {
//           telemetry.report('http.response', {
//             method: req.method,
//             status: event.status
//           });
//         }
//       },
//       error: error => {
//         telemetry.report('http.error', {
//           status: error.status
//         });
//       }
//     }),
//     finalize(() => {
//       telemetry.report('http.duration', {
//         ms: performance.now() - started
//       });
//     })
//   );
// };

// @Injectable()
// class GlobalErrorHandler implements ErrorHandler {
//   private telemetry = inject(TelemetryService);

//   handleError(error: unknown): void {
//     this.telemetry.report(
//       'application.unhandled-error',
//       redactError(error)
//     );
//   }
// }

// {
//   provide: ErrorHandler, useClass: GlobalErrorHandler
// }

declare const __brand: unique symbol;

type AccessToken = string & { [__brand]: 'AccessToken' }; // Branded Type

// const token1 : AccessToken = 'asd' // error
// const token1 : string = 'asd' as AccessToken // ok

type Session = { token: AccessToken };
type AuthError = Error;

type AuthState =
  | { kind: 'initializing' }
  | { kind: 'anonymous' }
  | { kind: 'authenticating' }
  | { kind: 'authenticated'; session: Session }
  | { kind: 'refreshing'; session: Session }
  | { kind: 'expired' }
  | { kind: 'failed'; reason: AuthError };

function assertNever(value: never): never {
  throw new Error(`Unhandled state: ${value}`);
}

function tokenFor(state: AuthState): AccessToken | null {
  switch (state.kind) {
    case 'authenticated':
      return state.session.token;
    case 'refreshing':
      return state.session.token;
    case 'initializing':
    case 'anonymous':
    case 'authenticating':
    case 'expired':
    case 'failed':
      return null;
    default:
      return assertNever(state);
  }
}
