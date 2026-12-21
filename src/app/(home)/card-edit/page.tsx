import { InsufficientRights } from "@/components/wrapper/insufficient-rights";
import { CARD_EDIT_MAIN_ROUTE } from "@/constants/route-tag";
import CardEditPage from "@/features/card-view/ui/card-edit-page";
import { getAllProducts } from "@/features/products/actions/get-all-products";
import { requireTabAccess } from "@/lib/access";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const { tab } = await searchParams;

  const { user } = await requireTabAccess(CARD_EDIT_MAIN_ROUTE, tab);

  if (!user) {
    return <InsufficientRights />;
  }

  const products = await getAllProducts();

  return <CardEditPage products={products} />;
}
