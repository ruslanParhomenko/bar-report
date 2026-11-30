import { getCardById } from "@/features/card-view/actions/get-card-by-id";
import CardEditPage from "@/features/card-view/ui/card-edit-page";
import { getAllProducts } from "@/features/products/actions/get-all-products";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!id) return null;

  const products = await getAllProducts();
  const dataCardById = await getCardById(id);

  if (!dataCardById) return null;

  return <CardEditPage dataCardById={dataCardById} products={products} />;
}
