import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PanelComponent } from './components/panel/panel.component';
import { HeaderComponent } from './components/header/header.component';
import { PanelEssentialsComponent } from './components/panel-essentials/panel-essentials.component';
import { FormsModule } from '@angular/forms';
import { PontoVirgulaPipe } from './pipes/ponto-virgula.pipe';
import { PlanejamentoComponent } from './components/planejamento/planejamento.component';
import { HttpClientModule } from '@angular/common/http';
import { PlanejamentosTableComponent } from './components/planejamentos-table/planejamentos-table.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { FooterComponent } from './components/footer/footer.component';
import { NgChartsModule } from 'ng2-charts';
import { AboutComponent } from './components/about/about.component';


@NgModule({
  declarations: [
    AppComponent,
    PanelComponent,
    HeaderComponent,
    PanelEssentialsComponent,
    PontoVirgulaPipe,
    PlanejamentoComponent,
    PlanejamentosTableComponent,
    FooterComponent,
    AboutComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatSlideToggleModule,
    MatTooltipModule,
    MatButtonModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatDividerModule,
    NgChartsModule,

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
