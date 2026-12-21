"use client";

import {
  createProduct,
  updateProduct,
} from "@/features/product-edit/actions/create-product";
import { ProductType } from "@/features/products/model/type";
import { useEdit } from "@/providers/edit-provider";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";

export function useProductForm(product?: ProductType, id?: string) {
  const router = useRouter();
  const { setIsEdit } = useEdit();

  const defaultValues = product
    ? {
        name: product.name,
        coefficient: product.coefficient,
        unit: product.unit,
        category: product.category,
        id: id || "",
      }
    : {};

  const form = useForm<ProductType>({
    defaultValues: defaultValues,
  });

  const onSubmit: SubmitHandler<ProductType> = async (data) => {
    try {
      if (!data.id) {
        await createProduct(data);
        toast.success("Продукт успешно создан");
      } else {
        const { id, ...formattedData } = data;
        await updateProduct(id, formattedData);
        toast.success("Продукт успешно обновлен");
      }

      form.reset();
    } catch (error) {
      if (error instanceof Error && error.message === "KEY_EXISTS") {
        toast.error("Продукт с таким key уже существует");

        form.setError("id", {
          type: "manual",
          message: "Такой key уже используется",
        });

        return;
      }

      toast.error("Ошибка сохранения продукта");
    }
    setIsEdit(false);
    router.back();
  };

  return {
    form: form,
    onSubmit: onSubmit,
  };
}
