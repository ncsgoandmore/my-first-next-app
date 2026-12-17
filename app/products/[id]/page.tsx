import AddToCartButton from "./add-to-cart-button";

async function getProduct(id: string) {
  const products: Record<string, { name: string; price: number; description: string }> = {
    "1": { name: "Ноутбук", price: 75000, description: "Учебный товар для демонстрации Server Component." },
    "2": { name: "Мышь", price: 1500, description: "Компактная беспроводная мышь." },
  };
  return products[id] ?? null;
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return <main><h1>Товар не найден</h1></main>;
  return <main><h1>{product.name}</h1><div className="card"><p>Цена: {product.price.toLocaleString("ru-RU")} ₽</p><p>{product.description}</p><AddToCartButton /></div></main>;
}
