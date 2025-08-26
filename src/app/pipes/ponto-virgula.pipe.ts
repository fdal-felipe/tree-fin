import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pontoVirgula'
})
export class PontoVirgulaPipe implements PipeTransform {

  transform(value: number | string): string {
    if (typeof value === 'number') {
      return value.toString().replace('.', ',');
    } else if (typeof value === 'string') {
      return value.replace('.', ',');
    } else {
      return value;
    }
  }

}
