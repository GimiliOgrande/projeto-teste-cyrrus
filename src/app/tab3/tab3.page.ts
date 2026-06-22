import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonAvatar, 
  IonButton, 
  IonIcon, 
  IonModal, 
  IonInput, 
  IonSelect, 
  IonSelectOption, 
  IonCard, 
  IonCardHeader, 
  IonCardSubtitle, 
  IonCardTitle, 
  IonCardContent, 
  IonBadge, 
  IonProgressBar,
  IonNote,
  IonButtons
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addOutline, trashOutline, checkmarkCircle, personOutline, calendarOutline, femaleOutline, maleOutline, transgenderOutline } from 'ionicons/icons';
import { ChildService } from '../services/child.service';
import { VaccineService } from '../services/vaccine.service';
import { Child } from '../models/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonList, 
    IonItem, 
    IonLabel, 
    IonAvatar, 
    IonButton, 
    IonIcon, 
    IonModal, 
    IonInput, 
    IonSelect, 
    IonSelectOption, 
    IonCard, 
    IonCardHeader, 
    IonCardSubtitle, 
    IonCardTitle, 
    IonCardContent, 
    IonBadge, 
    IonProgressBar,
    IonNote,
    IonButtons
  ],
})
export class Tab3Page implements OnInit {
  children$: Observable<Child[]>;
  selectedChild$: Observable<Child | null>;

  // Estado do formulário de nova criança
  isModalOpen = false;
  newName = '';
  newBirthdate = '';
  newGender: 'M' | 'F' | 'O' = 'M';
  newAvatar = 'avatar_boy1';

  // Avatares disponíveis com emojis e cores correspondentes
  avatars = [
    { value: 'avatar_boy1', label: 'Menino 1', emoji: '👦🏻', color: '#ABC270' }, // verde
    { value: 'avatar_boy2', label: 'Menino 2', emoji: '👦🏼', color: '#FDA769' }, // laranja
    { value: 'avatar_girl1', label: 'Menina 1', emoji: '👧🏻', color: '#FEC868' }, // amarelo
    { value: 'avatar_girl2', label: 'Menina 2', emoji: '👧🏼', color: '#473C33' }, // escuro
    { value: 'avatar_baby', label: 'Bebê', emoji: '👶', color: '#88827d' }
  ];

  constructor(
    private childService: ChildService,
    private vaccineService: VaccineService
  ) {
    // Registrar ícones do Ionic
    addIcons({
      addOutline,
      trashOutline,
      checkmarkCircle,
      personOutline,
      calendarOutline,
      femaleOutline,
      maleOutline,
      transgenderOutline
    });

    this.children$ = this.childService.getChildren$();
    this.selectedChild$ = this.childService.getSelectedChild$();
  }

  ngOnInit() {}

  // Selecionar perfil ativo
  onSelectChild(childId: string) {
    this.childService.selectChild(childId);
  }

  // Deletar perfil
  onDeleteChild(child: Child, event: Event) {
    event.stopPropagation(); // Evitar disparar a seleção ao clicar no botão de apagar
    
    const children = this.childService.getChildrenValue();
    if (children.length <= 1) {
      alert('Você deve manter pelo menos uma criança cadastrada para fins de demonstração.');
      return;
    }

    if (confirm(`Tem certeza que deseja excluir o perfil de ${child.name}?`)) {
      this.childService.deleteChild(child.id);
    }
  }

  // Abrir modal de cadastro
  openAddModal() {
    this.newName = '';
    this.newBirthdate = '';
    this.newGender = 'M';
    this.newAvatar = 'avatar_boy1';
    this.isModalOpen = true;
  }

  // Fechar modal
  closeModal() {
    this.isModalOpen = false;
  }

  // Salvar nova criança
  onSubmit() {
    if (!this.newName || !this.newBirthdate) {
      alert('Por favor, preencha o nome e a data de nascimento.');
      return;
    }

    // Validar data limite
    const selectedDate = new Date(this.newBirthdate);
    const today = new Date();
    if (selectedDate > today) {
      alert('A data de nascimento não pode ser no futuro.');
      return;
    }

    this.childService.addChild(
      this.newName,
      this.newBirthdate,
      this.newGender,
      this.newAvatar
    );

    this.isModalOpen = false;
  }

  // Calcular progresso vacinal para exibição em porcentagem
  getVaccineProgress(child: Child): number {
    const totalDoses = this.vaccineService.getAllDoses().length;
    if (totalDoses === 0) return 0;
    
    const appliedDoses = Object.keys(child.dosesApplied).length;
    return appliedDoses / totalDoses;
  }

  // Obter emoji do avatar
  getAvatarEmoji(avatarKey: string): string {
    const found = this.avatars.find(a => a.value === avatarKey);
    return found ? found.emoji : '👶';
  }

  // Obter cor de fundo do avatar
  getAvatarBgColor(avatarKey: string): string {
    const found = this.avatars.find(a => a.value === avatarKey);
    return found ? found.color : '#ABC270';
  }
}
