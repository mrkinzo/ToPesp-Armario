import { Amostra } from './Amostra';
import { Categoria } from './Categoria';

// Parâmetros de Navegação entre Telas
export type RootStackParamList = {
  Login: undefined;
  Registro: undefined;
  Inicio: undefined;
  Formulario: { id?: string; amostra?: Amostra; categoriaInicial?: Categoria } | undefined;
  Detalhes: { id: string };
  Perfil: undefined;
  Sobre: undefined;
};
