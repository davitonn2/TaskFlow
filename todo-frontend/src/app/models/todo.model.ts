export interface Todo {
  id: number;
  description: string;
  done: boolean;
  editando?: boolean; // usado para controlar edição
}
