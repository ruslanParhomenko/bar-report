import { CardPage } from "@/features/card-view";
import { getAllProductsCoefficient } from "@/features/card-view/actions/get-all-coefficient";
import { getCardById } from "@/features/card-view/actions/get-card-by-id";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!id) return null;

  const dataCardById = await getCardById(id);
  const products = await getAllProductsCoefficient();

  const coefficientsMap = new Map(
    products.map(({ id, coefficient }) => [id, coefficient]),
  );

  if (!dataCardById) return null;

  return (
    <CardPage
      dataCardById={dataCardById}
      coefficients={coefficientsMap}
      id={id}
    />
  );
}
