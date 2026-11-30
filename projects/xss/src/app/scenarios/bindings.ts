import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  // selector: 'app-example-one',
  imports: [FormsModule],
  template: `
    <div class="grid gap-5">
      <h1>Example 1</h1>
      <p>This page is ready for an example.</p>

      <textarea [(ngModel)]="content" [ngModelOptions]="{ updateOn: 'blur' }" rows="10" class="border w-full m-5"></textarea>

      <div>{{ content() }}</div>

      <div [innerHTML]="content()"></div>
    </div>
  `,
})
export class AngularBindings {
  content = signal('');
}
