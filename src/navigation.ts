// Menus principais aprovados (seção 45 de CONTINUIDADE-NOVO-SUPERTUDO.md).
// Ordem definida pelo usuário: Painel, Rotina, Conferência, Gestão, Ajustes.
export interface MainMenuItem {
  readonly path: string;
  readonly label: string;
}

export const MAIN_MENU: readonly MainMenuItem[] = [
  { path: '/painel', label: 'Painel' },
  { path: '/rotina', label: 'Rotina' },
  { path: '/conferencia', label: 'Conferência' },
  { path: '/gestao', label: 'Gestão' },
  { path: '/ajustes', label: 'Ajustes' },
];
