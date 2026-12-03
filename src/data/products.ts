export const categories = ['Camisetas', 'Moletons', 'Calças', 'Acessórios'] as const;
export const sizes = ['P', 'M', 'G', 'GG', 'XGG'] as const;
export const colors = { Preto: '#161616', 'Off-white': '#e6e2da', Cinza: '#727272' } as const;
type Category = typeof categories[number];
export type Size = typeof sizes[number] | 'Único';
export type Color = keyof typeof colors;
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  detail: string;
  colors: readonly Color[];
  sizes: readonly Size[];
  composition: string;
  availability: 'Disponível na simulação';
}

const collection: Array<[string, string, Category, number, Color, string, string]> = [
  ['no-signal-tee', 'NO SIGNAL TEE', 'Camisetas', 12990, 'Preto', 'Camiseta oversized preta com estampa tipográfica OFFLINE. Ombros deslocados e gola de estrutura firme.', 'Malha 100% algodão, 240 g/m².'],
  ['disconnected-tee', 'DISCONNECTED TEE', 'Camisetas', 13990, 'Off-white', 'Camiseta off-white de corte amplo com elementos gráficos industriais inspirados em falhas de sinal.', 'Malha 100% algodão, 240 g/m².'],
  ['system-error-hoodie', 'SYSTEM ERROR HOODIE', 'Moletons', 24990, 'Preto', 'Moletom preto oversized com estampa traseira Signal Red e capuz duplo.', 'Moletom felpado, 80% algodão e 20% poliéster.'],
  ['blackout-hoodie', 'BLACKOUT HOODIE', 'Moletons', 27990, 'Preto', 'Moletom preto minimalista de estrutura robusta, com bolso canguru e acabamento tonal.', 'Moletom encorpado, 85% algodão e 15% poliéster.'],
  ['static-cargo', 'STATIC CARGO', 'Calças', 28990, 'Preto', 'Calça cargo preta com bolsos utilitários e pernas amplas.', 'Sarja de algodão, 98% algodão e 2% elastano.'],
  ['no-rules-cargo', 'NO RULES CARGO', 'Calças', 29990, 'Cinza', 'Calça cargo cinza de modelagem ampla com costuras aparentes.', 'Sarja 100% algodão.'],
  ['offline-cap', 'OFFLINE CAP', 'Acessórios', 8990, 'Preto', 'Boné preto de seis painéis, bordado tipográfico e fecho ajustável.', 'Sarja 100% algodão e fecho de metal.'],
  ['lost-connection-bag', 'LOST CONNECTION BAG', 'Acessórios', 11990, 'Preto', 'Bolsa transversal compacta com alça ajustável e compartimento externo.', 'Nylon 100% poliamida, com forro de poliéster.'],
];

export const products: Product[] = collection.map(([slug, name, category, price, color, description, composition], index) => ({
  id: 'NS-00' + (index + 1), slug, name, category, price, colors: [color], description, composition,
  image: '/images/' + slug + '.webp', detail: '/images/' + slug + '-detail.webp',
  sizes: category === 'Acessórios' ? ['Único'] : sizes, availability: 'Disponível na simulação',
}));
export const findProduct = (slug: string | undefined) => products.find((product) => product.slug === slug);
export const money = (cents: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
export const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
