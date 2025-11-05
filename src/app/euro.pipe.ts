import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'euro'
})
export class EuroPipe implements PipeTransform {

  transform(value: number, ...args: unknown[]): string {
         return '€' + value.toFixed(4);
  }


}
