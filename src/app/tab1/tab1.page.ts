import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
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
  IonProgressBar, 
  IonIcon, 
  IonButton,
  IonSelect,
  IonSelectOption,
  IonList,
  IonItem,
  IonLabel,
  IonNote,
  IonButtons
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  alertCircleOutline, 
  checkmarkCircleOutline, 
  arrowForwardOutline, 
  ribbonOutline, 
  trendingUpOutline, 
  shieldCheckmarkOutline, 
  megaphoneOutline, 
  calendarOutline, 
  peopleOutline,
  chevronForwardOutline,
  notificationsOutline
} from 'ionicons/icons';
import { ChildService } from '../services/child.service';
import { VaccineService } from '../services/vaccine.service';
import { Child, Campaign, VaccineDose } from '../models/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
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
    IonProgressBar, 
    IonIcon, 
    IonButton,
    IonSelect,
    IonSelectOption,
    IonList,
    IonItem,
    IonLabel,
    IonNote,
    IonButtons
  ],
})
export class Tab1Page implements OnInit {
  children$: Observable<Child[]>;
  selectedChild$: Observable<Child | null>;
  campaigns: Campaign[] = [];
  constructor(
    public childService: ChildService,
    public vaccineService: VaccineService,
    public router: Router
  ) {
    addIcons({
      alertCircleOutline,
      checkmarkCircleOutline,
      arrowForwardOutline,
      ribbonOutline,
      trendingUpOutline,
      shieldCheckmarkOutline,
      megaphoneOutline,
      calendarOutline,
      peopleOutline,
      chevronForwardOutline,
      notificationsOutline
    });

    this.children$ = this.childService.getChildren$();
    this.selectedChild$ = this.childService.getSelectedChild$();
  }

  ngOnInit() {
    this.campaigns = this.vaccineService.getCampaigns();
  }

  // Alternar criança selecionada diretamente pelo Header
  onChildChange(event: any) {
    const childId = event.detail.value;
    if (childId) {
      this.childService.selectChild(childId);
    }
  }

  // Redireciona para a tab da caderneta (Tab 2)
  goToCard() {
    this.router.navigate(['/tabs/tab2']);
  }

  // Redireciona para o cadastro (Tab 3)
  goToFamily() {
    this.router.navigate(['/tabs/tab3']);
  }

  // Obter progresso numérico de 0 a 1
  getVaccineProgress(child: Child): number {
    const totalDoses = this.vaccineService.getAllDoses().length;
    if (totalDoses === 0) return 0;
    
    const appliedDoses = Object.keys(child.dosesApplied).length;
    return appliedDoses / totalDoses;
  }

  // Obter quantidade de vacinas atrasadas
  getOverdueDosesCount(child: Child): number {
    let overdueCount = 0;
    const doses = this.vaccineService.getAllDoses();
    for (const d of doses) {
      if (child.getDoseStatus(d) === 'ATRASADA') {
        overdueCount++;
      }
    }
    return overdueCount;
  }

  // Obter quantidade de vacinas pendentes (próximas)
  getPendingDosesCount(child: Child): number {
    let pendingCount = 0;
    const doses = this.vaccineService.getAllDoses();
    for (const d of doses) {
      if (child.getDoseStatus(d) === 'PENDENTE') {
        pendingCount++;
      }
    }
    return pendingCount;
  }

  // Obter lista de vacinas atrasadas (para mostrar um alerta direto)
  getOverdueDoses(child: Child): VaccineDose[] {
    const doses = this.vaccineService.getAllDosesSorted();
    return doses.filter(d => child.getDoseStatus(d) === 'ATRASADA').slice(0, 3); // no máximo 3 no alerta rápido
  }

  // Obter próxima vacina prevista
  getNextUpcomingDose(child: Child): VaccineDose | null {
    const doses = this.vaccineService.getAllDosesSorted();
    const upcoming = doses.filter(d => child.getDoseStatus(d) === 'PENDENTE');
    return upcoming.length > 0 ? upcoming[0] : null;
  }

  // Checar se a campanha é recomendada para a criança ativa
  isCampaignTarget(campaign: Campaign, child: Child | null): boolean {
    if (!child) return false;
    const age = child.getAgeInMonths();
    return age >= campaign.targetAgeMinMonths && age <= campaign.targetAgeMaxMonths;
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

  // Obter cor do avatar
  getAvatarBgColor(avatarUrl: string): string {
    switch (avatarUrl) {
      case 'avatar_boy1': return '#ABC270';
      case 'avatar_boy2': return '#FDA769';
      case 'avatar_girl1': return '#FEC868';
      case 'avatar_girl2': return '#473C33';
      default: return '#88827d';
    }
  }
}
