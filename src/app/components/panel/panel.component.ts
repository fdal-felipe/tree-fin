import { CdkScrollable } from '@angular/cdk/scrolling';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Planejamento } from 'src/app/classes/planejamento';
import { EssencialService } from 'src/app/services/essencial.service';
import { PlanejamentosService } from 'src/app/services/planejamentos.service';

@Component({
  selector: 'app-panel',
  templateUrl: './panel.component.html',
  styleUrls: ['./panel.component.css']
})
export class PanelComponent {
  constructor(
    private router: Router,
    private planService: PlanejamentosService,
    private essencialService: EssencialService) {
  }

  planejamento: Planejamento = new Planejamento();
  totalEssencial: number = 0;

  ngOnInit(): void {
    this.essencialService.totalAtual.subscribe(total => {
      this.totalEssencial = total;
      this.planejamento.essencial = this.checkDecimals(this.totalEssencial);
    });
  }

  goEssential(): void {
    this.router.navigate(['/panel-essential']);
  }

  checkDecimals(totalValue: number): number {
    return parseFloat(totalValue.toFixed(2));
  }

  goPlanejamento(id: number): void {
    this.router.navigate([`/planejamento/${id}`])
  }

  calculate(plan: Planejamento): void {
    
    if (this.planejamento.essencial >= this.planejamento.receita) {
      this.planejamento.investimento == 0;
      this.planejamento.naoEssencial == 0;
      this.planejamento.inesperado == 0;
    } else {
      this.planejamento.investimento = this.checkDecimals(
        ((this.planejamento.receita - this.planejamento.essencial) * 0.6));
      this.planejamento.naoEssencial = this.checkDecimals(
        ((this.planejamento.receita - this.planejamento.essencial) * 0.3));
      this.planejamento.inesperado = this.checkDecimals(
        ((this.planejamento.receita - this.planejamento.essencial) * 0.1));
      this.planejamento.data = new Date();
    }
    // após calcular os valores do planejamento, salve e trate resposta/erro:
    this.planService.postPlanejamento(this.planejamento).subscribe({
      next: (res) => {
        console.log('Planejamento salvo:', res);
        // se o json-server devolve o recurso criado com id
        if (res && (res as any).id !== undefined) {
          const id = (res as any).id;
          this.router.navigate([`/planejamento/${id}`]);
        } else {
          // fallback: navegar para a lista se não houver id
          this.router.navigate(['/planejamentos']);
        }
      },
      error: (err) => {
        console.error('Erro ao salvar planejamento:', err);
        const msg = err?.message ?? JSON.stringify(err);
        window.alert('Erro ao salvar planejamento: ' + msg);
      }
    });
  }
}