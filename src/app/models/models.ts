export interface AppliedDose {
  dateApplied: string;
  batch?: string;
  facility?: string;
}

export interface Vaccine {
  id: string;
  name: string;
  description: string;
  targetDiseases: string[];
}

export interface VaccineDose {
  id: string;
  vaccineId: string;
  vaccineName: string;
  name: string; // "1ª Dose", "Reforço", "Dose Única"
  ageMonthsDue: number;
  isOptional?: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  targetAgeMinMonths: number;
  targetAgeMaxMonths: number;
  bannerImage: string;
  tag: string;
}

export class Child {
  id: string;
  name: string;
  birthdate: string;
  gender: 'M' | 'F' | 'O';
  avatarUrl: string;
  dosesApplied: { [doseId: string]: AppliedDose };

  constructor(
    id: string,
    name: string,
    birthdate: string,
    gender: 'M' | 'F' | 'O',
    avatarUrl: string,
    dosesApplied: { [doseId: string]: AppliedDose } = {}
  ) {
    this.id = id;
    this.name = name;
    this.birthdate = birthdate;
    this.gender = gender;
    this.avatarUrl = avatarUrl;
    this.dosesApplied = dosesApplied || {};
  }

  // Obter idade em meses
  getAgeInMonths(currentDate: Date = new Date()): number {
    const birth = new Date(this.birthdate);
    const curr = new Date(currentDate);

    let months = (curr.getFullYear() - birth.getFullYear()) * 12;
    months -= birth.getMonth();
    months += curr.getMonth();

    // Ajustar se o dia do mês atual for menor que o dia de nascimento
    if (curr.getDate() < birth.getDate()) {
      months--;
    }

    return Math.max(0, months);
  }

  // Obter idade formatada
  getFormattedAge(currentDate: Date = new Date()): string {
    const totalMonths = this.getAgeInMonths(currentDate);
    if (totalMonths < 12) {
      return totalMonths === 1 ? '1 mês' : `${totalMonths} meses`;
    }
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    const yearsStr = years === 1 ? '1 ano' : `${years} anos`;
    const monthsStr = months > 0 ? (months === 1 ? ' e 1 mês' : ` e ${months} meses`) : '';

    return `${yearsStr}${monthsStr}`;
  }

  // Verificar se uma dose específica foi aplicada
  isDoseApplied(doseId: string): boolean {
    return !!this.dosesApplied[doseId];
  }

  // Obter detalhes da dose aplicada
  getAppliedDoseDetail(doseId: string): AppliedDose | undefined {
    return this.dosesApplied[doseId];
  }

  // Aplicar uma dose
  applyDose(doseId: string, dateApplied: string, batch?: string, facility?: string): void {
    this.dosesApplied[doseId] = {
      dateApplied,
      batch: batch || 'Não especificado',
      facility: facility || 'Posto de Saúde'
    };
  }

  // Remover a marcação de uma dose
  removeDose(doseId: string): void {
    delete this.dosesApplied[doseId];
  }

  // Obter o status de uma dose vacinal específica
  getDoseStatus(dose: VaccineDose, currentDate: Date = new Date()): 'REALIZADA' | 'ATRASADA' | 'PENDENTE' {
    if (this.isDoseApplied(dose.id)) {
      return 'REALIZADA';
    }

    const birth = new Date(this.birthdate);

    // Data prevista é data de nascimento + idade limite em meses
    const targetDate = new Date(birth);
    targetDate.setMonth(targetDate.getMonth() + dose.ageMonthsDue);

    const curr = new Date(currentDate);

    // Se a data prevista já passou da data atual, está em atraso
    if (curr > targetDate) {
      return 'ATRASADA';
    }

    return 'PENDENTE';
  }
}
