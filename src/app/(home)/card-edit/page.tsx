import CardEditPage from "@/features/card-view/ui/card-edit-page";
import { getAllProducts } from "@/features/products/actions/get-all-products";

export default async function Page() {
  const products = await getAllProducts();

  return <CardEditPage products={products} />;
}
