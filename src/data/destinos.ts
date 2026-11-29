export interface Destino {
  id: string;
  nome: string;
  pais: string;
  descricao: string;
  imagem: string;
}

export const destinos: Destino[] = [
  {
    id: 'paris',
    nome: 'Paris',
    pais: 'França',
    descricao: 'A Cidade Luz, famosa pela Torre Eiffel, museus históricos e gastronomia única.',
    imagem: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'toquio',
    nome: 'Tóquio',
    pais: 'Japão',
    descricao: 'Uma metrópole vibrante que mistura templos antigos com tecnologia de ponta.',
    imagem: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'rio-de-janeiro',
    nome: 'Rio de Janeiro',
    pais: 'Brasil',
    descricao: 'Praias icônicas, Cristo Redentor e paisagens naturais de tirar o fôlego.',
    imagem: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'roma',
    nome: 'Roma',
    pais: 'Itália',
    descricao: 'História viva em cada esquina, do Coliseu à Fontana di Trevi.',
    imagem: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
  },
];