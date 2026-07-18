import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, IonItemSliding } from '@ionic/angular';
import { Router } from '@angular/router';
import { SuggestionService } from '../../services/suggestion.service';
import { Suggestion } from '../../models/suggestion.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {
  filtro: 'todas' | 'sugerencia' | 'queja' = 'todas';

  constructor(
    public suggestionService: SuggestionService,
    private router: Router
  ) {}

  // Se recalcula automáticamente en cada ciclo de detección de cambios
  get filtered(): Suggestion[] {
    const all = this.suggestionService.getAll();
    if (this.filtro === 'todas') return all;
    return all.filter(s => s.type === this.filtro);
  }

  onSegmentChange(event: CustomEvent) {
    this.filtro = event.detail.value;
  }

  resolve(item: Suggestion, slidingItem: IonItemSliding) {
    this.suggestionService.markResolved(item.id);
    slidingItem.close();
  }

  openItem(item: Suggestion) {
    if (item.status === 'resuelta') {
      this.router.navigate(['/rating', item.id]);
    }
  }

  goToNew() {
    this.router.navigate(['/new']);
  }
}