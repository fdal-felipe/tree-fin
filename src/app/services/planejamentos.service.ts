import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Planejamento } from '../classes/planejamento';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlanejamentosService {

  constructor(private http: HttpClient) { }

  baseUrl: string = "http://localhost:3000/planejamentos";

  public getPlanejamentos(): Observable<Planejamento[]> {
    return this.http.get<Planejamento[]>(this.baseUrl);
  }

  public getPlanejamento(id: number): Observable<Planejamento> {
    const url = `${this.baseUrl}/${id}`;
    return this.http.get<Planejamento>(url);
  }

  public postPlanejamento(planejamento: Planejamento): Observable<Planejamento> {
    return this.http.post<Planejamento>(this.baseUrl, planejamento);
  }

  public deletePlanejamento(id : number): Observable<Planejamento> {
    const url = `${this.baseUrl}/${id}`;
    return this.http.delete<Planejamento>(url);
  }
}