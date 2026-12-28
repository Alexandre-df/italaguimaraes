import type { Item } from '../types';

interface ItemListProps {
  itens: Item[];
  onAlternar: (id: string) => void;
  onRemover: (id: string) => void;
}

export function ItemList({ itens, onAlternar, onRemover }: ItemListProps) {
  if (itens.length === 0) {
    return <p>Nenhum item cadastrado ainda.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
      {itens.map((item) => (
        <li
          key={item.id}
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={item.concluido}
              onChange={() => onAlternar(item.id)}
            />
            <span style={{ textDecoration: item.concluido ? 'line-through' : 'none' }}>
              {item.titulo}
            </span>
          </label>
          <button type="button" onClick={() => onRemover(item.id)}>
            Remover
          </button>
        </li>
      ))}
    </ul>
  );
}

