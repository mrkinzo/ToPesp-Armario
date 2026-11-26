export interface Minerais {
  id: string;
  nome: string;
  tipo: string;
  dureza: number;
  descricao: string;
  usuarioId?: string;
}

export type Mineral = Minerais;
