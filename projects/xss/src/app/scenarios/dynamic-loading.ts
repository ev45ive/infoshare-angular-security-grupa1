import {
  Component,
  computed,
  inject,
  SecurityContext,
  signal,
  TemplateRef,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmTextarea } from '../../../../../shared/ui/textarea/src';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ComponentType } from '@angular/cdk/overlay';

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
          <option [value]="example.key">Example {{ example.label }}</option>
        }
      </select>

      <h1 class="text-xl">View Container Ref:</h1>
      <ng-container #tutajMontuj></ng-container>

      <ng-template #tplRef let-banana="$implicit">
        {{ banana }}
      </ng-template>
    </div>
  `,
})
export class AngularDynamicLoading {
  content = signal('');

  tutajMontuj = viewChild('tutajMontuj', {
    read: ViewContainerRef,
  });

  stadBierz = viewChild('tplRef', {
    read: TemplateRef,
  });

  examples = [
    { label: 'Table', key: 'table' },
    { label: 'Chart ?', key: 'chart' },
  ];

  async loadExample(key: keyof typeof widgets): Promise<void> {
    if (!key) return;

    const component = await widgets[key]();

    const vcr = this.tutajMontuj();
    if (!vcr) return;

    // const viewRef = vcr!.createEmbeddedView(this.stadBierz()!,{
    //   $implicit:'bannaa'
    // }, { index: 0 });
    
    const viewRef = vcr.createComponent(component, { index: 0 });
    
    vcr.move(viewRef.hostView, 0);
  }
}

const widgets = {
  chart: () => import('./chart' + Math.random()).then((m) => m.Chart),
  table: () => import('./table').then((m) => m.TableExample),
 } as const;
// } as Record<string, () => Promise<any>>; // as const;
