import { Categoria } from './Categoria';

export interface AmostraInput {
  nome: string;
  categoria: Categoria;
  tipo: string;
  dureza?: number | null;
  descricao?: string;
  localizacao?: string;
  dataAquisicao?: string;
}

export interface Amostra extends AmostraInput {
  id: string;
  createdBy: string;
  createdAt?: any;
  updatedAt?: any;
}
