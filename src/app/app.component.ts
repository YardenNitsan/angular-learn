import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CounterAppComponent } from './mini-projects/counter-app/counter-app.component';
import { GetAndSetInputFieldValuesComponent } from './mini-projects/get-and-set-input-field-values/get-and-set-input-field-values.component';
import { StyleRulesOptionComponent } from './mini-projects/style-rules-option/style-rules-option.component';
import { IfElseControlFlowComponent } from './mini-projects/if-else-control-flow/if-else-control-flow.component';
import { SwitchStatementsComponent } from './mini-projects/switch-statements/switch-statements.component';
import { ForLoopsComponent } from './mini-projects/for-loops/for-loops.component';
import { ClickInputFocusBlurEventsComponent } from './mini-projects/click-input-focus-blur-events/click-input-focus-blur-events.component';
import { SignalsComponent } from './mini-projects/signals/signals.component';
import { DataTypesWithSignalsComponent } from './mini-projects/data-types-with-signals/data-types-with-signals.component';
import { ComputedSignalsComponent } from './mini-projects/computed-signals/computed-signals.component';
import { EffectComponent } from './mini-projects/effect/effect.component';
import { ForLoopsAdvancedComponent } from './mini-projects/for-loops-advanced/for-loops-advanced.component';
import { TwoWayBindingComponent } from './mini-projects/two-way-binding/two-way-binding.component';
import { ToDoListComponent } from './mini-projects/to-do-list/to-do-list.component';
import { DynamicStyleComponent } from './mini-projects/dynamic-style/dynamic-style.component';
import { DirectivsLearnComponent } from './mini-projects/directivs-learn/directivs-learn.component';
import { BasicRoutingComponent } from './mini-projects/basic-routing/basic-routing.component';
import { HeaderWithRoutingComponent } from './mini-projects/header-with-routing/header-with-routing.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    CounterAppComponent, 
    GetAndSetInputFieldValuesComponent, 
    StyleRulesOptionComponent, 
    IfElseControlFlowComponent,
    SwitchStatementsComponent,
    ForLoopsComponent,
    ClickInputFocusBlurEventsComponent,
    SignalsComponent,
    DataTypesWithSignalsComponent,
    ComputedSignalsComponent,
    EffectComponent, 
    ForLoopsAdvancedComponent,
    TwoWayBindingComponent,
    ToDoListComponent,
    DynamicStyleComponent,
    DirectivsLearnComponent,
    BasicRoutingComponent,
    HeaderWithRoutingComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AngularLearnFromScratch';
}
