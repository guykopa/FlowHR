import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'statusPipe', standalone: true })
export class StatusPipe implements PipeTransform {
  transform(value: string): string {
    const labels: Record<string, string> = {
      APPROVED: 'Approuvé',
      REJECTED: 'Refusé',
      DRAFT: 'Brouillon',
      SUBMITTED: 'Soumis',
      EXPORTED: 'Exporté',
      ANNUAL: 'Annuel',
      SICK: 'Maladie',
      PARENTAL: 'Parental',
      UNPAID: 'Sans solde',
      OTHER: 'Autre',
      PENDING_MANAGER_APPROVAL: 'En attente manager',
      PENDING_HR_VALIDATION: 'En attente RH',
      PENDING_BALANCE_CHECK: 'Vérification solde',
    };
    return labels[value] ?? value;
  }
}
