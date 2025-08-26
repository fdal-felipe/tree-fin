import { Component } from '@angular/core';
import { Planejamento } from 'src/app/classes/planejamento';
import { PlanejamentosService } from 'src/app/services/planejamentos.service';

@Component({
  selector: 'app-planejamentos-table',
  templateUrl: './planejamentos-table.component.html',
  styleUrls: ['./planejamentos-table.component.css']
})
export class PlanejamentosTableComponent {
  constructor(private service: PlanejamentosService) { }

  ngOnInit(): void {
    this.buscarPlanejamentos();
  }

  planejamentos: Planejamento[] = []; 

  buscarPlanejamentos() : void {
    this.service.getPlanejamentos()
    .subscribe(resposta => this.planejamentos = resposta);
  }

  excluir(id: number | undefined) : void {
    this.service.deletePlanejamento(id!)
    .subscribe({
      next: () => {
        window.alert("Planejamento excluido");
        this.planejamentos = this.planejamentos.filter(p => p.id !== id);
      },
      error: erro => {
        console.error(erro);
        window.alert(erro);
      }
    });
  }
}
