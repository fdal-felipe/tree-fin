import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EssencialService } from 'src/app/services/essencial.service';

@Component({
  selector: 'app-panel-essentials',
  templateUrl: './panel-essentials.component.html',
  styleUrls: ['./panel-essentials.component.css']
})
export class PanelEssentialsComponent {
  constructor(
    private router: Router,
    private service: EssencialService
    ) { }

  residencia: number = 0.00;
  servicos: number = 0.00;
  educacao: number = 0.00;
  saude: number = 0.00;
  alimentacao: number = 0.00;
  transporte: number = 0.00;
  total: number = 0.00;

  calculateEssentials(): void {
    this.total = this.residencia + this.servicos + this.educacao + this.saude + this.alimentacao + this.transporte;
    this.total = parseFloat(this.total.toFixed(2));
  }

  checkDecimals(totalValue: number): number {
    return parseFloat(totalValue.toFixed(2));
  }

  goPanel(): void {
    this.service.updateTotal(this.total);
    this.router.navigate(['/panel']);
  }

}