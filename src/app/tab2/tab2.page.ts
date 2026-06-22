import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent, 
  IonCardSubtitle,
  IonBadge, 
  IonIcon, 
  IonButton,
  IonSelect,
  IonSelectOption,
  IonList,
  IonItem,
  IonLabel,
  IonNote,
  IonButtons,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonModal,
  IonInput,
  IonGrid,
  IonRow,
  IonCol,
  IonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  checkmarkCircle, 
  alertCircle, 
  hourglassOutline, 
  shieldOutline, 
  calendarOutline, 
  medkitOutline, 
  businessOutline, 
  barcodeOutline, 
  closeOutline, 
  createOutline,
  refreshOutline,
  searchOutline
} from 'ionicons/icons';
import { ChildService } from '../services/child.service';
import { VaccineService } from '../services/vaccine.service';
import { Child, VaccineDose, Vaccine } from '../models/models';
import { Observable } from 'rxjs';

interface GroupedDoses {
  ageLabel: string;
  ageMonths: number;
  doses: VaccineDose[];
}

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardContent, 
    IonCardSubtitle,
    IonBadge, 
    IonIcon, 
    IonButton,
    IonSelect,
    IonSelectOption,
    IonList,
    IonItem,
    IonLabel,
    IonNote,
    IonButtons,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonModal,
    IonInput,
    IonGrid,
    IonRow,
    IonCol,
    IonText
  ]
})
export class Tab2Page implements OnInit {
  children$: Observable<Child[]>;
  selectedChild$: Observable<Child | null>;

  // Filtros
  searchTerm = '';
  selectedFilter = 'all'; // 'all', 'completed', 'pending', 'overdue'

  // Modal de Detalhes / Aplicação
  isDetailModalOpen = false;
  selectedDose: VaccineDose | null = null;
  selectedVaccine: Vaccine | null = null;

  // Campos do formulário de aplicação
  formDateApplied = '';
  formBatch = '';
  formFacility = '';

  constructor(
    public childService: ChildService,
    public vaccineService: VaccineService
  ) {
    addIcons({
      checkmarkCircle,
      alertCircle,
      hourglassOutline,
      shieldOutline,
      calendarOutline,
      medkitOutline,
      businessOutline,
      barcodeOutline,
      closeOutline,
      createOutline,
      refreshOutline,
      searchOutline
    });

    this.children$ = this.childService.getChildren$();
    this.selectedChild$ = this.childService.getSelectedChild$();
  }

  ngOnInit() {}

  // Mudar criança
  onChildChange(event: any) {
    const childId = event.detail.value;
    if (childId) {
      this.childService.selectChild(childId);
    }
  }

  // Agrupar as doses filtradas por faixa etária
  getGroupedDoses(child: Child): GroupedDoses[] {
    const allDoses = this.vaccineService.getAllDosesSorted();
    
    // Filtrar primeiro por busca e status
    const filtered = allDoses.filter(dose => {
      // Filtro de Texto
      const matchesSearch = dose.vaccineName.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
                            dose.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      if (!matchesSearch) return false;

      // Filtro de Status
      const status = child.getDoseStatus(dose);
      if (this.selectedFilter === 'completed' && status !== 'REALIZADA') return false;
      if (this.selectedFilter === 'pending' && status !== 'PENDENTE') return false;
      if (this.selectedFilter === 'overdue' && status !== 'ATRASADA') return false;

      return true;
    });

    // Agrupar por ageMonthsDue
    const groups: { [key: number]: VaccineDose[] } = {};
    for (const dose of filtered) {
      if (!groups[dose.ageMonthsDue]) {
        groups[dose.ageMonthsDue] = [];
      }
      groups[dose.ageMonthsDue].push(dose);
    }

    // Transformar em array ordenado
    return Object.keys(groups)
      .map(key => {
        const months = Number(key);
        return {
          ageMonths: months,
          ageLabel: this.getAgeLabel(months),
          doses: groups[months]
        };
      })
      .sort((a, b) => a.ageMonths - b.ageMonths);
  }

  // Rótulo legível para faixa etária
  getAgeLabel(months: number): string {
    if (months === 0) return 'Ao Nascer';
    if (months < 12) return `${months} Meses`;
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (remainingMonths === 0) {
      return years === 1 ? '1 Ano' : `${years} Anos`;
    }
    return `${years} ${years === 1 ? 'Ano' : 'Anos'} e ${remainingMonths} ${remainingMonths === 1 ? 'Mês' : 'Meses'}`;
  }

  // Detalhar dose clicada
  openDoseDetails(dose: VaccineDose, child: Child) {
    this.selectedDose = dose;
    this.selectedVaccine = this.vaccineService.getVaccineById(dose.vaccineId) || null;
    
    const applied = child.getAppliedDoseDetail(dose.id);
    if (applied) {
      this.formDateApplied = applied.dateApplied;
      this.formBatch = applied.batch || '';
      this.formFacility = applied.facility || '';
    } else {
      // Iniciar formulário com valores padrão
      this.formDateApplied = new Date().toISOString().split('T')[0];
      this.formBatch = '';
      this.formFacility = 'Posto de Saúde Central';
    }

    this.isDetailModalOpen = true;
  }

  // Fechar modal de detalhes
  closeDetailModal() {
    this.isDetailModalOpen = false;
    this.selectedDose = null;
    this.selectedVaccine = null;
  }

  // Aplicar vacina
  applyDose(child: Child) {
    if (!this.selectedDose) return;

    if (!this.formDateApplied) {
      alert('Por favor, informe a data de aplicação.');
      return;
    }

    // Validar data futura
    const selectedDate = new Date(this.formDateApplied);
    const today = new Date();
    if (selectedDate > today) {
      alert('A data de aplicação não pode ser no futuro.');
      return;
    }

    // Validar se data de aplicação é anterior ao nascimento
    const birth = new Date(child.birthdate);
    if (selectedDate < birth) {
      alert('A data de aplicação não pode ser anterior à data de nascimento da criança.');
      return;
    }

    this.childService.applyVaccineDose(
      child.id,
      this.selectedDose.id,
      this.formDateApplied,
      this.formBatch,
      this.formFacility
    );

    this.closeDetailModal();
  }

  // Desfazer aplicação de vacina
  undoDose(child: Child) {
    if (!this.selectedDose) return;

    if (confirm(`Deseja realmente remover o registro de aplicação desta vacina? O status voltará a ser Pendente ou Atrasado.`)) {
      this.childService.removeVaccineDose(child.id, this.selectedDose.id);
      this.closeDetailModal();
    }
  }

  // Utilitário para verificar status
  getDoseStatusLabel(child: Child, dose: VaccineDose): string {
    const status = child.getDoseStatus(dose);
    if (status === 'REALIZADA') return 'Realizada';
    if (status === 'ATRASADA') return 'Em Atraso';
    return 'Pendente';
  }

  // Obter avatar emoji
  getAvatarEmoji(avatarUrl: string): string {
    switch (avatarUrl) {
      case 'avatar_boy1': return '👦🏻';
      case 'avatar_boy2': return '👦🏼';
      case 'avatar_girl1': return '👧🏻';
      case 'avatar_girl2': return '👧🏼';
      default: return '👶';
    }
  }
}
