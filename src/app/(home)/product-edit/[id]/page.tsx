import { InsufficientRights } from "@/components/wrapper/insufficient-rights";
import { PRODUCT_EDIT_MAIN_ROUTE } from "@/constants/route-tag";
import { ProductEditPage } from "@/features/product-edit";
import { getProduct } from "@/features/product-view/actions/get-product";
import { requireTabAccess } from "@/lib/access";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const { id } = await params;
  if (!id) return null;

  const { tab } = await searchParams;

  const { user } = await requireTabAccess(PRODUCT_EDIT_MAIN_ROUTE, tab);

  if (!user) {
    return <InsufficientRights />;
  }

  const product = await getProduct(id);

  if (!product) return null;

  return <ProductEditPage product={product} id={id} />;
}
