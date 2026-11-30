import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterLink, RouterLinkActive, RouterOutlet, Routes } from '@angular/router';

@Component({
  selector: 'app-example-one',
  template: '<h1>Example 1</h1><p>This page is ready for an example.</p>',
})
class ExampleOne {}

@Component({
  selector: 'app-example-two',
  template: '<h1>Example 2</h1><p>This page is ready for an example.</p>',
})
class ExampleTwo {}

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'example-1' },
  { path: 'example-1', component: ExampleOne },
  { path: 'example-2', component: ExampleTwo },
  { path: '**', redirectTo: 'example-1' },
];

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header class="header">
      <div class="header-inner">
        <a class="brand" routerLink="/">Notes</a>
        <nav aria-label="Main navigation">
          <a routerLink="/example-1" routerLinkActive="active" ariaCurrentWhenActive="page">Example 1</a>
          <a routerLink="/example-2" routerLinkActive="active" ariaCurrentWhenActive="page">Example 2</a>
        </nav>
      </div>
    </header>
    <main class="content"><router-outlet /></main>
  `,
})
class App {}

bootstrapApplication(App, { providers: [provideRouter(routes)] }).catch((error: unknown) =>
  console.error(error),
);
