import { Injectable } from '@angular/core';
import { Vaccine, VaccineDose, Campaign } from '../models/models';

@Injectable({
  providedIn: 'root',
})
export class VaccineService {
  // Catálogo de Vacinas Oficiais (SUS/PNI Adaptado)
  private vaccines: Vaccine[] = [
    {
      id: 'bcg',
      name: 'BCG',
      description: 'Previne as formas graves da tuberculose, principalmente as meningites tuberculosa e miliar.',
      targetDiseases: ['Tuberculose'],
    },
    {
      id: 'hepb',
      name: 'Hepatite B',
      description: 'Previne a hepatite do tipo B, uma infecção viral grave que afeta o fígado.',
      targetDiseases: ['Hepatite B'],
    },
    {
      id: 'penta',
      name: 'Pentavalente',
      description: 'Previne difteria, tétano, coqueluche, hepatite B e infecções causadas pela bactéria Haemophilus influenzae tipo b (meningite, pneumonia, etc.).',
      targetDiseases: ['Difteria', 'Tétano', 'Coqueluche', 'Hepatite B', 'Meningite por Hib', 'Pneumonia por Hib'],
    },
    {
      id: 'vip',
      name: 'VIP (Poliomielite Inativada)',
      description: 'Previne a poliomielite (paralisia infantil). Vacina injetável composta por vírus inativados.',
      targetDiseases: ['Poliomielite (Paralisia Infantil)'],
    },
    {
      id: 'vop',
      name: 'VOP (Poliomielite Oral)',
      description: 'Reforço contra a poliomielite. Vacina oral de vírus vivos atenuados (as famosas gotinhas).',
      targetDiseases: ['Poliomielite (Paralisia Infantil)'],
    },
    {
      id: 'vorh',
      name: 'Rotavírus Humano',
      description: 'Previne gastroenterites (diarreias graves e vômitos) causadas por rotavírus.',
      targetDiseases: ['Diarreia por Rotavírus'],
    },
    {
      id: 'pneumo10',
      name: 'Pneumocócica 10-Valente',
      description: 'Previne contra doenças invasivas e otite média aguda causadas por Streptococcus pneumoniae (pneumonias, meningites, otites).',
      targetDiseases: ['Pneumonia', 'Meningite', 'Otite', 'Sepse'],
    },
    {
      id: 'meningoc',
      name: 'Meningocócica C',
      description: 'Previne contra a meningite e meningococcemia causadas pela bactéria Neisseria meningitidis do sorogrupo C.',
      targetDiseases: ['Meningite Tipo C', 'Meningococcemia'],
    },
    {
      id: 'febreamarela',
      name: 'Febre Amarela',
      description: 'Previne contra a febre amarela, doença infecciosa grave transmitida por mosquitos.',
      targetDiseases: ['Febre Amarela'],
    },
    {
      id: 'tripliceviral',
      name: 'Tríplice Viral',
      description: 'Previne contra sarampo, caxumba e rubéola. Altamente contagiosas.',
      targetDiseases: ['Sarampo', 'Caxumba', 'Rubéola'],
    },
    {
      id: 'tetraviral',
      name: 'Tetra Viral / Tríplice + Varicela',
      description: 'Previne contra sarampo, caxumba, rubéola e varicela (catapora).',
      targetDiseases: ['Sarampo', 'Caxumba', 'Rubéola', 'Varicela (Catapora)'],
    },
    {
      id: 'dtp',
      name: 'DTP',
      description: 'Tríplice bacteriana infantil. Previne difteria, tétano e coqueluche (reforço).',
      targetDiseases: ['Difteria', 'Tétano', 'Coqueluche'],
    },
    {
      id: 'hepa',
      name: 'Hepatite A',
      description: 'Previne contra a infecção pelo vírus da hepatite A, transmitida principalmente por água ou alimentos contaminados.',
      targetDiseases: ['Hepatite A'],
    },
    {
      id: 'varicela',
      name: 'Varicela',
      description: 'Previne contra a varicela (catapora) na infância.',
      targetDiseases: ['Varicela (Catapora)'],
    }
  ];

  // Lista Cronológica de Doses de Vacina
  private doses: VaccineDose[] = [
    // Ao Nascer (0 meses)
    { id: 'bcg_unica', vaccineId: 'bcg', vaccineName: 'BCG', name: 'Dose Única', ageMonthsDue: 0 },
    { id: 'hepb_nascimento', vaccineId: 'hepb', vaccineName: 'Hepatite B', name: 'Dose ao Nascer', ageMonthsDue: 0 },
    
    // 2 Meses
    { id: 'penta_1', vaccineId: 'penta', vaccineName: 'Pentavalente', name: '1ª Dose', ageMonthsDue: 2 },
    { id: 'vip_1', vaccineId: 'vip', vaccineName: 'VIP', name: '1ª Dose', ageMonthsDue: 2 },
    { id: 'vorh_1', vaccineId: 'vorh', vaccineName: 'Rotavírus', name: '1ª Dose', ageMonthsDue: 2 },
    { id: 'pneumo10_1', vaccineId: 'pneumo10', vaccineName: 'Pneumocócica 10V', name: '1ª Dose', ageMonthsDue: 2 },
    
    // 3 Meses
    { id: 'meningoc_1', vaccineId: 'meningoc', vaccineName: 'Meningocócica C', name: '1ª Dose', ageMonthsDue: 3 },
    
    // 4 Meses
    { id: 'penta_2', vaccineId: 'penta', vaccineName: 'Pentavalente', name: '2ª Dose', ageMonthsDue: 4 },
    { id: 'vip_2', vaccineId: 'vip', vaccineName: 'VIP', name: '2ª Dose', ageMonthsDue: 4 },
    { id: 'vorh_2', vaccineId: 'vorh', vaccineName: 'Rotavírus', name: '2ª Dose', ageMonthsDue: 4 },
    { id: 'pneumo10_2', vaccineId: 'pneumo10', vaccineName: 'Pneumocócica 10V', name: '2ª Dose', ageMonthsDue: 4 },
    
    // 5 Meses
    { id: 'meningoc_2', vaccineId: 'meningoc', vaccineName: 'Meningocócica C', name: '2ª Dose', ageMonthsDue: 5 },
    
    // 6 Meses
    { id: 'penta_3', vaccineId: 'penta', vaccineName: 'Pentavalente', name: '3ª Dose', ageMonthsDue: 6 },
    { id: 'vip_3', vaccineId: 'vip', vaccineName: 'VIP', name: '3ª Dose', ageMonthsDue: 6 },
    
    // 9 Meses
    { id: 'fa_1', vaccineId: 'febreamarela', vaccineName: 'Febre Amarela', name: '1ª Dose', ageMonthsDue: 9 },
    
    // 12 Meses (1 ano)
    { id: 'triplice_1', vaccineId: 'tripliceviral', vaccineName: 'Tríplice Viral (SCR)', name: '1ª Dose', ageMonthsDue: 12 },
    { id: 'pneumo10_ref', vaccineId: 'pneumo10', vaccineName: 'Pneumocócica 10V', name: 'Reforço', ageMonthsDue: 12 },
    { id: 'meningoc_ref', vaccineId: 'meningoc', vaccineName: 'Meningocócica C', name: 'Reforço', ageMonthsDue: 12 },
    
    // 15 Meses
    { id: 'dtp_ref1', vaccineId: 'dtp', vaccineName: 'DTP', name: '1º Reforço', ageMonthsDue: 15 },
    { id: 'vop_ref1', vaccineId: 'vop', vaccineName: 'VOP (Gotinha)', name: '1º Reforço', ageMonthsDue: 15 },
    { id: 'hepa_unica', vaccineId: 'hepa', vaccineName: 'Hepatite A', name: 'Dose Única', ageMonthsDue: 15 },
    { id: 'tetra_viral', vaccineId: 'tetraviral', vaccineName: 'Tetra Viral', name: 'Dose Única', ageMonthsDue: 15 },
    
    // 4 Anos
    { id: 'dtp_ref2', vaccineId: 'dtp', vaccineName: 'DTP', name: '2º Reforço', ageMonthsDue: 48 },
    { id: 'vop_ref2', vaccineId: 'vop', vaccineName: 'VOP (Gotinha)', name: '2º Reforço', ageMonthsDue: 48 },
    { id: 'varicela_unica', vaccineId: 'varicela', vaccineName: 'Varicela', name: 'Dose Única', ageMonthsDue: 48 },
    { id: 'fa_ref', vaccineId: 'febreamarela', vaccineName: 'Febre Amarela', name: 'Reforço', ageMonthsDue: 48 }
  ];

  // Campanhas de Vacinação Ativas (Mock)
  private campaigns: Campaign[] = [
    {
      id: 'campanha_influenza',
      title: 'Campanha de Vacinação contra a Influenza (Gripe)',
      description: 'A imunização anual contra a Influenza é fundamental para prevenir complicações respiratórias graves em crianças e bebês de 6 meses a menores de 6 anos.',
      startDate: '2026-04-01',
      endDate: '2026-08-30',
      targetAgeMinMonths: 6,
      targetAgeMaxMonths: 71,
      bannerImage: 'assets/campaigns/influenza.jpg',
      tag: 'Influenza'
    },
    {
      id: 'campanha_gotinha',
      title: 'Campanha de Combate à Poliomielite (Zé Gotinha)',
      description: 'Leve seus filhos para tomar a gotinha da vitória! O público-alvo prioritário são crianças de 1 a 5 anos incompletos para a dose oral (VOP).',
      startDate: '2026-06-01',
      endDate: '2026-07-31',
      targetAgeMinMonths: 12,
      targetAgeMaxMonths: 59,
      bannerImage: 'assets/campaigns/poliomielite.jpg',
      tag: 'Poliomielite'
    },
    {
      id: 'campanha_multivacinacao',
      title: 'Campanha Nacional de Multivacinação',
      description: 'Campanha nacional para atualizar a caderneta de vacinas de crianças e adolescentes. Procure o posto de saúde mais próximo para checar pendências.',
      startDate: '2026-05-15',
      endDate: '2026-07-15',
      targetAgeMinMonths: 0,
      targetAgeMaxMonths: 180,
      bannerImage: 'assets/campaigns/multivacinacao.jpg',
      tag: 'Multivacinação'
    }
  ];

  constructor() {}

  // Retorna todas as vacinas
  getVaccines(): Vaccine[] {
    return this.vaccines;
  }

  // Busca vacina por ID
  getVaccineById(id: string): Vaccine | undefined {
    return this.vaccines.find(v => v.id === id);
  }

  // Retorna todas as doses
  getAllDoses(): VaccineDose[] {
    return this.doses;
  }

  // Retorna doses ordenadas por idade em meses
  getAllDosesSorted(): VaccineDose[] {
    return [...this.doses].sort((a, b) => a.ageMonthsDue - b.ageMonthsDue);
  }

  // Retorna as campanhas ativas
  getCampaigns(): Campaign[] {
    return this.campaigns;
  }

  // Retorna campanhas indicadas para a idade da criança
  getCampaignsForAge(ageMonths: number): Campaign[] {
    return this.campaigns.filter(
      c => ageMonths >= c.targetAgeMinMonths && ageMonths <= c.targetAgeMaxMonths
    );
  }
}
