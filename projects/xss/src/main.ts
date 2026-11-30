import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet } from '@angular/router';
import { Component } from '@angular/core';
import { xssRoutes } from './app/xss.routes';

// AOT 
// - Ahead of Time Compilation 
// - Template is App Code!
// - angular syntax in string -> compiled render functions
// template: '<router-outlet />' + Math.random() // Value could not be determined statically

// Template/Component binding - selector must be a string
//   Value could not be determined statically.(-991010)

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
class App {}

bootstrapApplication(App, { providers: [provideRouter(xssRoutes)] }).catch((error: unknown) =>
  console.error(error),
);
