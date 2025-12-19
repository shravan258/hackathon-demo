// app.module.ts (For Angular 17 compatibility)

import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms'; // Needed for forms/inputs
import { BaseChartDirective } from 'ng2-charts'; // Changed from NgChartsModule as per migration guide

// Replaced Angular Material legacy modules with their modern counterparts
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HttpClientModule } from '@angular/common/http';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { CarouselModule } from 'ngx-bootstrap/carousel';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    HttpClientModule,
    MatButtonModule, // Replaced MatLegacyButtonModule
    MatCardModule, // Replaced MatLegacyCardModule
    MatCheckboxModule, // Replaced MatLegacyCheckboxModule
    MatInputModule, // Replaced MatLegacyInputModule
    MatProgressSpinnerModule, // Replaced MatLegacyProgressSpinnerModule
    MatChipsModule, // Replaced MatLegacyChipsModule
    MatTabsModule, // Replaced MatLegacyTabsModule
    BaseChartDirective, // Replaced NgChartsModule
    CarouselModule
  ],
  providers: [],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] // Added CUSTOM_ELEMENTS_SCHEMA as per migration guide
})
export class AppModule { }