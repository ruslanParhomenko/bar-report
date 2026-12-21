import { ProductViewPage } from "@/features/product-view";
import { getProduct } from "@/features/product-view/actions/get-product";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!id) return null;

  const dataProduct = await getProduct(id);

  if (!dataProduct) return null;

  return <ProductViewPage dataProduct={dataProduct} productId={id} />;
}
