import { Injectable } from '@angular/core';
import { Suggestion } from '../models/suggestion.model';

@Injectable({ providedIn: 'root' }) // singleton en toda la app
export class SuggestionService {
  private suggestions: Suggestion[] = [
    {
      id: 1,
      type: 'sugerencia',
      subject: 'Mejorar el wifi de la biblioteca',
      description: 'La señal de wifi en la biblioteca es muy débil y se corta constantemente durante los exámenes.',
      anonymous: false,
      status: 'pendiente',
    },
    {
      id: 2,
      type: 'queja',
      subject: 'Aire acondicionado dañado en el salón 304',
      description: 'El aire acondicionado del salón 304 lleva dañado más de dos semanas y las clases son muy calurosas.',
      anonymous: true,
      status: 'resuelta',
    },
    {
      id: 3,
      type: 'queja',
      subject: 'Falta de enchufes en la cafetería',
      description: 'Sería muy útil contar con más tomas de corriente cerca de las mesas de la cafetería para cargar los portátiles.',
      anonymous: false,
      status: 'pendiente',
    },
  ];

  getAll(): Suggestion[] {
    return this.suggestions;
  }

  getById(id: number): Suggestion | undefined {
    return this.suggestions.find(s => s.id === id);
  }

  add(data: {
    type: 'sugerencia' | 'queja';
    subject: string;
    description: string;
    anonymous: boolean;
  }): void {
    const newId = this.suggestions.length
      ? Math.max(...this.suggestions.map(s => s.id)) + 1
      : 1;

    this.suggestions.push({
      id: newId,
      type: data.type,
      subject: data.subject,
      description: data.description,
      anonymous: data.anonymous,
      status: 'pendiente',
    });
  }

  markResolved(id: number): void {
    const item = this.getById(id);
    if (item) item.status = 'resuelta';
  }

  rate(id: number, rating: number, comment: string): void {
    const item = this.getById(id);
    if (item) {
      item.rating = rating;
      item.ratingComment = comment;
    }
  }
}