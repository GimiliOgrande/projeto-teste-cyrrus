import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Child, AppliedDose } from '../models/models';

@Injectable({
  providedIn: 'root',
})
export class ChildService {
  private childrenSubject = new BehaviorSubject<Child[]>([]);
  private selectedChildSubject = new BehaviorSubject<Child | null>(null);

  constructor() {
    this.loadFromStorage();
  }

  // Obter Observable da lista de crianças
  getChildren$(): Observable<Child[]> {
    return this.childrenSubject.asObservable();
  }

  // Obter lista sincrona
  getChildrenValue(): Child[] {
    return this.childrenSubject.getValue();
  }

  // Obter Observable da criança selecionada
  getSelectedChild$(): Observable<Child | null> {
    return this.selectedChildSubject.asObservable();
  }

  // Obter criança selecionada sincrona
  getSelectedChildValue(): Child | null {
    return this.selectedChildSubject.getValue();
  }

  // Selecionar uma criança ativa
  selectChild(childId: string): void {
    const children = this.getChildrenValue();
    const child = children.find(c => c.id === childId) || null;
    this.selectedChildSubject.next(child);
    if (child) {
      localStorage.setItem('selectedChildId', childId);
    } else {
      localStorage.removeItem('selectedChildId');
    }
  }

  // Salvar no localStorage e atualizar Subjects
  private save(children: Child[]): void {
    this.childrenSubject.next(children);

    // Serializar dados para o Storage
    const serialized = children.map(c => ({
      id: c.id,
      name: c.name,
      birthdate: c.birthdate,
      gender: c.gender,
      avatarUrl: c.avatarUrl,
      dosesApplied: c.dosesApplied
    }));

    localStorage.setItem('children_data', JSON.stringify(serialized));

    // Atualizar criança selecionada
    const currentSelected = this.getSelectedChildValue();
    if (currentSelected) {
      const updated = children.find(c => c.id === currentSelected.id);
      if (updated) {
        this.selectedChildSubject.next(updated);
      } else if (children.length > 0) {
        this.selectChild(children[0].id);
      } else {
        this.selectedChildSubject.next(null);
        localStorage.removeItem('selectedChildId');
      }
    } else if (children.length > 0) {
      this.selectChild(children[0].id);
    }
  }

  // Carregar dados ou inicializar mock
  private loadFromStorage(): void {
    const dataStr = localStorage.getItem('children_data');

    if (dataStr) {
      try {
        const parsed = JSON.parse(dataStr) as any[];
        const children = parsed.map(c =>
          new Child(c.id, c.name, c.birthdate, c.gender, c.avatarUrl, c.dosesApplied)
        );
        this.childrenSubject.next(children);

        const lastSelectedId = localStorage.getItem('selectedChildId');
        if (lastSelectedId) {
          const selected = children.find(c => c.id === lastSelectedId);
          if (selected) {
            this.selectedChildSubject.next(selected);
            return;
          }
        }

        if (children.length > 0) {
          this.selectChild(children[0].id);
        }
      } catch (e) {
        console.error('Erro ao ler dados do localStorage. Reiniciando dados mock.', e);
        this.initializeMockData();
      }
    } else {
      this.initializeMockData();
    }
  }

  // Inicializar dados mock para a avaliação de cenários
  private initializeMockData(): void {
    const today = new Date();

    // 1. Lucas - 3 meses de idade (nasceu há ~90 dias)
    const birthLucas = new Date(today);
    birthLucas.setMonth(birthLucas.getMonth() - 3);
    // Ajustar para um dia legível
    birthLucas.setDate(15);
    const dateLucasStr = birthLucas.toISOString().split('T')[0];

    const lucas = new Child(
      'lucas_id',
      'Lucas Silva',
      dateLucasStr,
      'M',
      'avatar_boy1',
      {
        // BCG ao nascer - Aplicada
        'bcg_unica': { dateApplied: dateLucasStr, batch: 'BCG983A', facility: 'Maternidade Santa Helena' },
        // Hepatite B ao nascer - Aplicada
        'hepb_nascimento': { dateApplied: dateLucasStr, batch: 'HB82736', facility: 'Maternidade Santa Helena' },
        // 2 meses: Pentavalente (1ª dose), VIP (1ª dose), Pneumo10 (1ª dose) - Aplicadas
        'penta_1': { dateApplied: this.offsetDateStr(dateLucasStr, 60), batch: 'PENT332B', facility: 'UBS Central' },
        'vip_1': { dateApplied: this.offsetDateStr(dateLucasStr, 60), batch: 'VIP9981', facility: 'UBS Central' },
        'pneumo10_1': { dateApplied: this.offsetDateStr(dateLucasStr, 60), batch: 'PN10-881', facility: 'UBS Central' }
        // OBS: Rotavírus 1ª dose (devia ser aos 2 meses) não foi aplicada -> VAI CONSTAR EM ATRASO (Cenário 2)
        // OBS 2: Meningocócica C aos 3 meses está pendente (Cenário 1)
      }
    );

    // 2. Sophia - 18 meses de idade (1 ano e 6 meses)
    const birthSophia = new Date(today);
    birthSophia.setMonth(birthSophia.getMonth() - 18);
    birthSophia.setDate(10);
    const dateSophiaStr = birthSophia.toISOString().split('T')[0];

    const sophia = new Child(
      'sophia_id',
      'Sophia Silva',
      dateSophiaStr,
      'F',
      'avatar_girl1',
      {
        // BCG e Hepatite B ao nascer
        'bcg_unica': { dateApplied: dateSophiaStr, batch: 'BCG812A', facility: 'Hospital Mário Covas' },
        'hepb_nascimento': { dateApplied: dateSophiaStr, batch: 'HB1283B', facility: 'Hospital Mário Covas' },
        // 2 meses
        'penta_1': { dateApplied: this.offsetDateStr(dateSophiaStr, 62), batch: 'PENT772', facility: 'UBS Vila Nova' },
        'vip_1': { dateApplied: this.offsetDateStr(dateSophiaStr, 62), batch: 'VIP8812', facility: 'UBS Vila Nova' },
        'vorh_1': { dateApplied: this.offsetDateStr(dateSophiaStr, 62), batch: 'ROT9921', facility: 'UBS Vila Nova' },
        'pneumo10_1': { dateApplied: this.offsetDateStr(dateSophiaStr, 62), batch: 'PN993A', facility: 'UBS Vila Nova' },
        // 3 meses
        'meningoc_1': { dateApplied: this.offsetDateStr(dateSophiaStr, 93), batch: 'MEN827B', facility: 'UBS Vila Nova' },
        // 4 meses
        'penta_2': { dateApplied: this.offsetDateStr(dateSophiaStr, 124), batch: 'PENT881', facility: 'UBS Vila Nova' },
        'vip_2': { dateApplied: this.offsetDateStr(dateSophiaStr, 124), batch: 'VIP9927', facility: 'UBS Vila Nova' },
        'vorh_2': { dateApplied: this.offsetDateStr(dateSophiaStr, 124), batch: 'ROT882B', facility: 'UBS Vila Nova' },
        'pneumo10_2': { dateApplied: this.offsetDateStr(dateSophiaStr, 124), batch: 'PN994C', facility: 'UBS Vila Nova' },
        // 5 meses
        'meningoc_2': { dateApplied: this.offsetDateStr(dateSophiaStr, 155), batch: 'MEN992C', facility: 'UBS Vila Nova' },
        // 6 meses
        'penta_3': { dateApplied: this.offsetDateStr(dateSophiaStr, 186), batch: 'PENT992', facility: 'UBS Vila Nova' },
        'vip_3': { dateApplied: this.offsetDateStr(dateSophiaStr, 186), batch: 'VIP0021', facility: 'UBS Vila Nova' },
        // 9 meses
        'fa_1': { dateApplied: this.offsetDateStr(dateSophiaStr, 278), batch: 'FA9283B', facility: 'UBS Vila Nova' },
        // 12 meses
        'triplice_1': { dateApplied: this.offsetDateStr(dateSophiaStr, 365), batch: 'SCR881C', facility: 'UBS Vila Nova' },
        'meningoc_ref': { dateApplied: this.offsetDateStr(dateSophiaStr, 365), batch: 'MEN002A', facility: 'UBS Vila Nova' },
        // OBS: Pneumo10 Reforço aos 12 meses não foi aplicada -> VAI CONSTAR EM ATRASO (Cenário 2)
        // 15 meses
        'vop_ref1': { dateApplied: this.offsetDateStr(dateSophiaStr, 456), batch: 'VOP001A', facility: 'UBS Vila Nova' },
        'hepa_unica': { dateApplied: this.offsetDateStr(dateSophiaStr, 456), batch: 'HA9928', facility: 'UBS Vila Nova' }
        // OBS: DTP Reforço aos 15 meses não foi aplicada -> VAI CONSTAR EM ATRASO (Cenário 2)
        // OBS: Tetra Viral aos 15 meses não foi aplicada -> VAI CONSTAR EM ATRASO (Cenário 2)
      }
    );

    const children = [lucas, sophia];
    this.save(children);
  }

  // Utilitário para calcular data deslocada em dias
  private offsetDateStr(baseDateStr: string, days: number): string {
    const base = new Date(baseDateStr);
    base.setDate(base.getDate() + days);
    return base.toISOString().split('T')[0];
  }

  // Adicionar nova criança
  addChild(name: string, birthdate: string, gender: 'M' | 'F' | 'O', avatarUrl: string): void {
    const newId = 'child_' + Date.now();
    const newChild = new Child(newId, name, birthdate, gender, avatarUrl, {});
    const children = [...this.getChildrenValue(), newChild];
    this.save(children);
    this.selectChild(newId);
  }

  // Atualizar dados de uma criança
  updateChild(updatedChild: Child): void {
    const children = this.getChildrenValue().map(c =>
      c.id === updatedChild.id ? updatedChild : c
    );
    this.save(children);
  }

  // Excluir perfil de criança
  deleteChild(childId: string): void {
    const children = this.getChildrenValue().filter(c => c.id !== childId);
    this.save(children);
  }

  // Registrar aplicação de dose vacinal
  applyVaccineDose(childId: string, doseId: string, dateApplied: string, batch?: string, facility?: string): void {
    const children = this.getChildrenValue().map(c => {
      if (c.id === childId) {
        // Criar uma nova instância do Child para manter os métodos intactos
        const copy = new Child(c.id, c.name, c.birthdate, c.gender, c.avatarUrl, { ...c.dosesApplied });
        copy.applyDose(doseId, dateApplied, batch, facility);
        return copy;
      }
      return c;
    });
    this.save(children);
  }

  // Remover registro de dose aplicada (desfazer)
  removeVaccineDose(childId: string, doseId: string): void {
    const children = this.getChildrenValue().map(c => {
      if (c.id === childId) {
        const copy = new Child(c.id, c.name, c.birthdate, c.gender, c.avatarUrl, { ...c.dosesApplied });
        copy.removeDose(doseId);
        return copy;
      }
      return c;
    });
    this.save(children);
  }
}
