import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dataBr' })
export class DataBrPipe implements PipeTransform {
  transform(data: string): string {
    if (!data) return 'Sem prazo';
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  }
}