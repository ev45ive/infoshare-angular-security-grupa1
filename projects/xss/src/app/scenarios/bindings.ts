import { Component, computed, inject, SecurityContext, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmTextarea } from '../../../../../shared/ui/textarea/src';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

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

      <h3 class="text-xl">Template binding</h3>
      <div>{{ content() }}</div>
      
      <h3 class="text-xl">[innerHTML] binding</h3>
      <div [innerHTML]="content()"></div>
      
      <!-- <h3 class="text-xl">[innerHTML] bypass</h3>
      <div [innerHTML]="safeContent()"></div> -->

    </div>
  `,
})
export class AngularBindings {
  content = signal('');

  sanitizer = inject(DomSanitizer)

  sanitizedContent = computed(() =>  this.sanitizer.sanitize(SecurityContext.HTML, this.content()))

  safeContent = computed<SafeHtml>(() =>  this.sanitizer.bypassSecurityTrustHtml(this.content()))

  examples = [
    '<div id="banana"><img src=x onerror="console.log(window)"> Hax0r! \x3Cscript> alert`test` ',
    '<a href="javascript: alert`test1` ">test </a>',
    '<a href="#kotwica">naglowek 1 </a> <div id="kotwica" name="sekcja_1"> tresc 1</div>',
    '<a id="config" href="Banana1" name="url"> attacker.com/ </div> <a id="config" href="Banana2" name="value"> Phishing!</div>'
  ];

  loadExample(index: string): void {
    if (index === '') return;
    const example = this.examples[Number(index)];
    if (example !== undefined) {
      this.content.set(example);
    }
  }
}
