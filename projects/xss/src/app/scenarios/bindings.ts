import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmTextarea } from '../../../../../shared/ui/textarea/src';

@Component({
  // selector: 'app-example-one',
  imports: [FormsModule, HlmTextarea],
  template: `
    <div class="grid gap-5">
      <h1>Example 1</h1>
      <p>This page is ready for an example.</p>

      <select class="border w-full m-5" (change)="loadExample($any($event.target).value)">
        <option value="">Select an example</option>
        @for (example of examples; track $index) {
          <option [value]="$index">Example {{ $index + 1 }}</option>
        }
      </select>



      <textarea
        hlmTextarea
        [(ngModel)]="content"
        [ngModelOptions]="{ updateOn: 'blur' }"
        rows="10"
        class="w-full m-5"
      ></textarea>

      <div>{{ content() }}</div>

      <div [innerHTML]="content()"></div>
    </div>
  `,
})
export class AngularBindings {
  content = signal('');

  examples = [
    '<div id="banana"><img src=x onerror="console.log(window)"> Hax0r! \x3Cscript> alert`test` ',
    '<a href="javascript: alert`test1` ">test </a>',
    '<a href="#kotwica">naglowek </a> <div id="kotwica"> tresc </div>'
  ];

  loadExample(index: string): void {
    if (index === '') return;
    const example = this.examples[Number(index)];
    if (example !== undefined) {
      this.content.set(example);
    }
  }
}
