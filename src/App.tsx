import { useState } from 'react';
import { Header } from './components/Header';
import { ItemList } from './components/ItemList';
import type { Item } from './types';

export default function App() {
  const [itens, setItens] = useState<Item[]>([]);

  function adicionarItem() {
    const novo: Item = {
      id: crypto.randomUUID(),
      titulo: `Item ${itens.length + 1}`,
      concluido: false,
    };
    setItens((atual) => [...atual, novo]);
  }

  function alternarItem(id: string) {
    setItens((atual) =>
      atual.map((item) =>
        item.id === id ? { ...item, concluido: !item.concluido } : item
      )
    );
  }

  function removerItem(id: string) {
    setItens((atual) => atual.filter((item) => item.id !== id));
  }

  return (
    <main style={{ maxWidth: 640, margin: '32px auto', padding: '0 16px' }}>
      <Header
        titulo="Minha Aplicação"
        total={itens.length}
        onAdicionar={adicionarItem}
      />
      <ItemList
        itens={itens}
        onAlternar={alternarItem}
        onRemover={removerItem}
      />
    </main>
  );
}

