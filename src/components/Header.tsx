interface HeaderProps {
  titulo: string;
  total: number;
  onAdicionar: () => void;
}

export function Header({ titulo, total, onAdicionar }: HeaderProps) {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
      <div>
        <h1 style={{ margin: 0 }}>{titulo}</h1>
        <small>{total} {total === 1 ? 'item' : 'itens'}</small>
      </div>
      <button type="button" onClick={onAdicionar}>
        Adicionar item
      </button>
    </header>
  );
}

