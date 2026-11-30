"use client";
import CardEditPage from "@/features/card-view/ui/card-edit-page";
import CardViewPage from "@/features/card-view/ui/card-view-page";
import { CalculationCardType } from "@/features/tech-card/model/type";
import { useEdit } from "@/providers/edit-provider";

export default function CardPage({
  dataCardById,
  coefficients,
}: {
  dataCardById: CalculationCardType;
  coefficients: Map<string, string>;
}) {
  const { isEdit } = useEdit();

  console.log("isEdit", isEdit);

  if (isEdit) {
    return (
      <CardEditPage dataCardById={dataCardById} coefficients={coefficients} />
    );
  }

  return (
    <CardViewPage dataCardById={dataCardById} coefficients={coefficients} />
  );
}
