import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { ProfileCardComponent } from './components/profile-card/profile-card.component';
import { HighlightDirective } from './directives/highlight.directive';
import { UppercaseSkillsPipe } from './pipes/uppercase-skills.pipe';

@NgModule({
  declarations: [
    AppComponent,
    ProfileCardComponent,
    HighlightDirective,
    UppercaseSkillsPipe
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
