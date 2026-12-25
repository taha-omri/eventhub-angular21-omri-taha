// Forme d'un événement de l'association
export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string; // date au format ISO : 'AAAA-MM-JJ'
  place: string;
  price: number; // 0 = gratuit
  imageUrl: string;
  description: string;
}
