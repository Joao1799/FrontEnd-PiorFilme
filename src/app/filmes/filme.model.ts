export interface Filme {
  id: number;
  year: number;
  title: string;
  studios: string[];
  producers: string[];
  winner: boolean;
}

export interface PaginaFilmes {
  content: Filme[];
  number: number;
  totalPages: number;
}

export interface FiltroFilmes {
  pagina: number;
  tamanho: number;
  ano?: string;
  vencedor?: string;
}

export interface AnoComVencedores {
  year: number;
  winnerCount: number;
}

export interface EstudioComVitorias {
  name: string;
  winCount: number;
}

export interface IntervaloProdutor {
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
}

export interface IntervalosProdutores {
  min: IntervaloProdutor[];
  max: IntervaloProdutor[];
}