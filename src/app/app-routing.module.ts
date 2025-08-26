import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PanelComponent } from './components/panel/panel.component';
import { PanelEssentialsComponent } from './components/panel-essentials/panel-essentials.component';
import { PlanejamentoComponent } from './components/planejamento/planejamento.component';
import { PlanejamentosTableComponent } from './components/planejamentos-table/planejamentos-table.component';
import { AboutComponent } from './components/about/about.component';

const routes: Routes = [
  { path: "", redirectTo: "panel", pathMatch: "full"},
  { path: "panel", component: PanelComponent },
  { path: "panel-essential", component: PanelEssentialsComponent },
  { path: "planejamento/:id", component: PlanejamentoComponent },
  { path: "planejamentos", component: PlanejamentosTableComponent },
  { path: "sobre-nos", component: AboutComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
