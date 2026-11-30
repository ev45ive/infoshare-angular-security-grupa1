import { Routes } from '@angular/router';
import { XssShellComponent } from './xss-shell.component';
import { AdditionalScenariosComponent } from './additional-scenarios.component';
import { ResourceUrlComponent } from './resource-url.component';
import { BindingDirectivesLabComponent } from './scenarios/binding-directives-lab.component';
import { Component } from '@angular/core';

@Component({ selector: 'resource-demo', template: '<p>Przykładowy lokalny formularz.</p>' })
class ResourceDemo {}





import {
  DomHintComponent,
  DomLabComponent,
  DomSolutionComponent,
  DomSolutionHintComponent,
} from './scenarios/dom-xss';
import {
  BypassHintComponent,
  BypassLabComponent,
  BypassSolutionComponent,
  BypassSolutionHintComponent,
} from './scenarios/sanitizer-bypass';
import { AngularBindings } from './scenarios/bindings';
import { AngularDynamicLoading } from './scenarios/dynamic-loading';

export const xssRoutes: Routes = [
  { path: '', pathMatch: 'full', component: XssShellComponent },
  { path: 'resource-url', component: ResourceUrlComponent },
  { path: 'resource-demo', component: ResourceDemo },
  { path: 'directives', component: BindingDirectivesLabComponent },
  { path: 'stored', component: AdditionalScenariosComponent, data: { scenario: 'stored' } },
  { path: 'trust-pipe', component: AdditionalScenariosComponent, data: { scenario: 'pipe' } },
  { path: 'widget', component: AdditionalScenariosComponent, data: { scenario: 'widget' } },
  { path: 'post-sanitization', component: AdditionalScenariosComponent, data: { scenario: 'mutation' } },
  {
    path: 'xss',
    children: [
      { path: 'bindings', component: AngularBindings },
      { path: 'dynamic-loading', component: AngularDynamicLoading },
      { path: 'dom', component: DomLabComponent },
      { path: 'dom-hint', outlet: 'hint', component: DomHintComponent },
      { path: 'dom-solution', component: DomSolutionComponent },
      { path: 'dom-solution-hint', outlet: 'hint', component: DomSolutionHintComponent },
      { path: 'bypass', component: BypassLabComponent },
      { path: 'bypass-hint', outlet: 'hint', component: BypassHintComponent },
      { path: 'bypass-solution', component: BypassSolutionComponent },
      { path: 'bypass-solution-hint', outlet: 'hint', component: BypassSolutionHintComponent },
    ],
  },
  { path: '**', redirectTo: '' },
];


