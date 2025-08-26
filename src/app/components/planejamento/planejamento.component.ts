import { ChartData, ChartEvent, ChartType } from 'chart.js';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PlanejamentosService } from 'src/app/services/planejamentos.service';
import { Planejamento } from 'src/app/classes/planejamento';



@Component({
  selector: 'app-planejamento',
  templateUrl: './planejamento.component.html',
  styleUrls: ['./planejamento.component.css']
})
export class PlanejamentoComponent {

  constructor(
    private service: PlanejamentosService,
    private route: ActivatedRoute, //a partir deste servico obtem o parametro da rota (id) 
    private router: Router) { }

  idPlanejamento!: number;
  percentEssencial!: number;
  percentInvestimento!: number;
  percentNaoEssencial!: number;
  percentInesperado!: number;

  planejamento: Planejamento = new Planejamento(); //Para trazer a informação do formulário

  ngOnInit(): void {
    const idRota = this.route.snapshot.paramMap.get("id");

    if (idRota !== null && !isNaN(Number(idRota))) {
      this.idPlanejamento = Number(idRota);
      this.buscar(this.idPlanejamento);
    } else {
      console.error('Id inválido.')
    }
  }

  calcularPorcentagem(): void {
    this.percentEssencial = (this.planejamento.essencial * 100) / this.planejamento.receita;
    this.percentInvestimento = (this.planejamento.investimento * 100) / this.planejamento.receita;
    this.percentNaoEssencial = (this.planejamento.naoEssencial * 100) / this.planejamento.receita;
    this.percentInesperado = (this.planejamento.inesperado * 100) / this.planejamento.receita;

    //atualiza o gráfico
    this.polarAreaChartData = {
      labels: this.polarAreaChartLabels,
      datasets: [
        {
          data: [this.percentEssencial, this.percentInvestimento, this.percentNaoEssencial, this.percentInesperado],
          label: '%',
          backgroundColor: [
            'rgb(0,0,139,0.4)',
            'rgb(0,100,0,0.4)',
            'rgb(255,140,0,0.4)',
            'rgb(139,0,0,0.4)'
          ],
          borderColor: [
            'rgba(0,0,139,0.4)',
            'rgb(0,100,0,0.4)',
            'rgb(255,140,0,0.4)',
            'rgb(139,0,0,0.4)'
          ]
        },
      ],
    };
  }

  buscar(id: number): void {
    this.service.getPlanejamento(id)
      .subscribe(res => {
        this.planejamento = res
        this.calcularPorcentagem();
      });
  }

  fechar(): void {
    this.router.navigate(['/']);
  }

  // PolarArea
  public polarAreaChartLabels: string[] = [
    'Essencial',
    'Investimento',
    'Não essencial',
    'Inesperado',
  ];

  public polarAreaChartData: ChartData<'polarArea'> = {
    labels: this.polarAreaChartLabels,
    datasets: [
      {
        data: [this.percentEssencial, this.percentInvestimento, this.percentNaoEssencial, this.percentInesperado],
        label: '%',
        backgroundColor: [
          '#6959CD',
          '#00FFFF',
          '#00FA9A',
          '#DAA520'
        ]
      },
    ],
  };

  public polarAreaLegend = true;

  public polarAreaChartType: ChartType = 'polarArea';

  // events
  public chartClicked({
    event,
    active,
  }: {
    event: ChartEvent;
    active: object[];
  }): void {
    console.log(event, active);
  }

  public chartHovered({
    event,
    active,
  }: {
    event: ChartEvent;
    active: object[];
  }): void {
    console.log(event, active);
  }


}
