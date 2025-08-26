import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class EssencialService {

  constructor() { }

  private totalInput = new BehaviorSubject<number>(0);
  totalAtual = this.totalInput.asObservable();

  updateTotal(total: number) {
    this.totalInput.next(total);
  }
}
