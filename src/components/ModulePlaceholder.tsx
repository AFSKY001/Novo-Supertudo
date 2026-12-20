interface ModulePlaceholderProps {
  readonly title: string;
}

// Estado vazio explicativo (Pacote 9): informa o que falta, sem dados fictícios.
export function ModulePlaceholder({ title }: ModulePlaceholderProps) {
  return (
    <section className="empty-state" aria-labelledby="module-title">
      <h1 id="module-title" className="page-title">
        {title}
      </h1>
      <p className="empty-state-text">
        Este módulo ainda não tem conteúdo. A funcionalidade será construída depois da auditoria
        correspondente e da especificação aprovada.
      </p>
    </section>
  );
}
