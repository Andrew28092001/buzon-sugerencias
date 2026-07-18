export interface Suggestion {
  id: number;
  type: 'sugerencia' | 'queja';
  subject: string;
  description: string;
  anonymous: boolean;
  status: 'pendiente' | 'resuelta';
  rating?: number;         // 1 a 5, solo si ya fue calificada
  ratingComment?: string;  // comentario opcional de la calificación
}