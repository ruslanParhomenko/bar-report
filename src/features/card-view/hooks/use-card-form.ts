"use client";
import { createCard } from "@/features/card-view/actions/create-card";
import { updateCard } from "@/features/card-view/actions/update-card";
import {
  calculationCardDefaultValues,
  calculationCardSchema,
  CalculationCardType,
} from "@/features/card-view/model/schema";
import { useEdit } from "@/providers/edit-provider";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export default function useCardForm({
  dataCardById,
}: {
  dataCardById?: CalculationCardType;
}) {
  const idCard = dataCardById?.id?.toString();
  const { setIsEdit } = useEdit();

  const form = useForm<
    z.input<typeof calculationCardSchema>,
    unknown,
    z.output<typeof calculationCardSchema>
  >({
    resolver: zodResolver(calculationCardSchema),
    defaultValues: calculationCardDefaultValues,
    mode: "onBlur",
  });

  const recipeArray = useFieldArray({
    control: form.control,
    name: "recipe",
  });

  const onSubmit: SubmitHandler<
    z.output<typeof calculationCardSchema>
  > = async (data) => {
    const { id, ...rest } = data;
    try {
      if (!idCard) {
        await createCard(data);
        toast.success("Продукт успешно создан");
      } else {
        await updateCard(idCard, rest);
        toast.success("Продукт успешно обновлен");
      }

      form.reset(calculationCardDefaultValues);
    } catch (error) {
      if (error instanceof Error && error.message === "CARD_ID_EXISTS") {
        toast.error("Карта с таким номером уже существует");

        form.setError("id", {
          type: "manual",
          message: "Этот номер карты уже используется",
        });

        return;
      }

      toast.error("Ошибка сохранения продукта");
    }
    setIsEdit(false);
  };

  useEffect(() => {
    if (dataCardById) {
      form.reset({
        ...dataCardById,
        recipe: dataCardById.recipe,
      });
      recipeArray.replace(dataCardById.recipe);
    } else {
      form.reset(calculationCardDefaultValues);
    }
  }, [dataCardById]);
  return {
    form,
    recipeArray,
    onSubmit,
  };
}
