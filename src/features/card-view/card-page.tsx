import CardViewPage from "@/features/card-view/ui/card-view-page";
import { CalculationCardType } from "@/features/tech-card/model/type";

export default function CardPage({
  dataCardById,
  coefficients,
  id,
}: {
  dataCardById: CalculationCardType;
  coefficients: Map<string, string>;
  id: string;
}) {
  return (
    <CardViewPage
      dataCardById={dataCardById}
      coefficients={coefficients}
      id={id}
    />
  );
}
