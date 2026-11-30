"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  SubmitHandler,
  useFieldArray,
  useForm,
  UseFormReturn,
  useWatch,
} from "react-hook-form";

import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

import {
  calculationCardDefaultValues,
  calculationCardSchema,
  CalculationCardType,
} from "@/features/card-view/model/schema";
import { useLocalStorageForm } from "@/hooks/use-local-storage";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

import NumericInput from "@/components/input-controlled/numeric-input";
import SelectFieldWithSearch2 from "@/components/input-form/select-with-search-2";
import TextInput from "@/components/input-form/text-input";
import SelectInput from "@/components/select/select-input";
import FormWrapper from "@/components/wrapper/form-wrapper";
import { createCard } from "@/features/card-view/actions/create-card";
import { updateCard } from "@/features/card-view/actions/update-card";
import { CATEGORY } from "@/features/card-view/model/constants";
import { getAllProducts } from "@/features/products/actions/get-all-products";
import { ProductType } from "@/features/products/model/type";
import { useEdit } from "@/providers/edit-provider";
import z from "zod";

export default function CardEditPage({
  dataCardById,
  coefficients,
}: {
  dataCardById: CalculationCardType;
  coefficients: Map<string, string>;
}) {
  const idCard = dataCardById?.id?.toString();
  const { isEdit, setIsEdit, registerReset } = useEdit();

  const STORAGE_KEY = "add-card";

  const [dataOptions, setDataOptions] = useState<
    { label: string; value: string }[]
  >([]);

  const [dataProduct, setDataProduct] = useState<ProductType[]>([]);

  const form = useForm<
    z.input<typeof calculationCardSchema>,
    unknown,
    z.output<typeof calculationCardSchema>
  >({
    resolver: zodResolver(calculationCardSchema),
    defaultValues: calculationCardDefaultValues,
    mode: "onBlur",
  });

  const { isLoaded } = useLocalStorageForm(form, STORAGE_KEY);

  const category =
    useWatch({
      control: form.control,
      name: "category",
    }) || "";

  const portion =
    useWatch({
      control: form.control,
      name: "portion",
    }) || 1;

  const recipe =
    useWatch({
      control: form.control,
      name: "recipe",
    }) || [];

  const weight =
    useWatch({
      control: form.control,
      name: "weight",
    }) || 0;

  const RecipeArray = useFieldArray({
    control: form.control,
    name: "recipe",
  });

  const computedValues = useMemo(() => {
    let totalNeto = 0;
    let totalBruto = 0;
    let totalBruto_2 = 0;
    let totalNeto_2 = 0;

    const values = recipe.map((r) => {
      const weight = Number(r.quantity || 0);
      const coefficient = Number(coefficients.get(r.nameId!) || 1);

      const neto = weight * coefficient;
      const bruto2 = weight * +portion;
      const neto2 = weight * +portion * coefficient;

      totalBruto += weight;
      totalNeto += neto;
      totalBruto_2 += bruto2;
      totalNeto_2 += neto2;

      return { neto, bruto2, neto2 };
    });

    return {
      values,
      totals: { totalNeto, totalBruto, totalNeto_2, totalBruto_2 },
    };
  }, [recipe, portion, coefficients]);

  const onSubmit: SubmitHandler<
    z.output<typeof calculationCardSchema>
  > = async (data) => {
    const { id, ...rest } = data;
    try {
      if (!idCard) {
        await createCard(data);
        toast.success("Продукт успешно создан");
      } else {
        await updateCard(id, rest);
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
    (async () => {
      const products = await getAllProducts();
      if (!products) return;
      setDataProduct(products);
      setDataOptions(
        products.map((p) => ({ label: p.name, value: p.id?.toString() || "" })),
      );
    })();
  }, []);

  useEffect(() => {
    if (dataCardById) {
      form.reset(dataCardById);
      RecipeArray.replace(dataCardById.recipe);
    } else {
      form.reset(calculationCardDefaultValues);
    }

    registerReset(() => form.reset(calculationCardDefaultValues));
  }, [dataCardById]);

  if (!isLoaded) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        ...loading
      </div>
    );
  }

  return (
    <FormWrapper
      form={form as unknown as UseFormReturn<CalculationCardType>}
      onSubmit={onSubmit}
    >
      <div className="flex h-[88dvh] flex-col p-2 print:p-8">
        <div className="flex flex-col gap-1">
          <TextInput
            fieldLabel="Наименование"
            fieldName="name"
            orientation="horizontal"
            className="h-5! rounded-none border-0 border-b font-bold shadow-none"
          />
          <TextInput
            fieldLabel="Тех карта:"
            fieldName="id"
            orientation="horizontal"
            className="h-5! rounded-none border-0 border-b shadow-none"
          />

          <SelectInput
            fieldLabel="Категория продукта:"
            fieldName="category"

            options={CATEGORY}
            className="h-5! rounded-none border-0 border-b text-black! shadow-none [&>svg]:hidden"
          />

          <TextInput
            fieldLabel="Срок хранения:"
            fieldName="expirationPeriod"
            orientation="horizontal"
            className="h-5! rounded-none border-0 border-b shadow-none"
          />

          <TextInput
            fieldLabel="Вес:"
            fieldName="weight"
            orientation="horizontal"
          />
        </div>
        <div className="mt-8 flex-1">
          <Table className="table-auto md:table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead className="w-6 md:w-8" />
                <TableHead className="w-30 md:w-60" />
                <TableHead className="w-6 md:w-12" />
                <TableHead colSpan={2} className="text-center">
                  1 {category === "pf" || weight === "kg" ? "кг" : "порция"}
                </TableHead>
                <TableHead colSpan={2} className="text-center">
                  <div className="flex items-center justify-center gap-3">
                    <NumericInput
                      fieldName="portion"
                      className="h-full rounded-none border-0 border-b shadow-none"
                    />
                    {category === "pf" || weight === "kg" ? "кг" : "порция"}
                  </div>
                </TableHead>
                {isEdit && <TableHead className="w-14" />}
              </TableRow>

              <TableRow>
                <TableHead className="w-6 border-r"></TableHead>
                <TableHead className="text-center text-xs md:text-sm">
                  продукт
                </TableHead>
                <TableHead className="w-16 border-x text-center">ед</TableHead>
                <TableHead className="w-30 border-x text-center text-xs md:text-sm">
                  брутто
                </TableHead>
                <TableHead className="w-30 border-x text-center text-xs md:text-sm">
                  нетто
                </TableHead>
                <TableHead className="w-30 border-x text-center text-xs md:text-sm">
                  брутто
                </TableHead>
                <TableHead className="w-30 border-x text-center text-xs md:text-sm">
                  нетто
                </TableHead>
                {isEdit && <TableHead className="w-18" />}
              </TableRow>
            </TableHeader>

            <TableBody>
              {RecipeArray.fields.map((field, idx) => {
                const { neto, bruto2, neto2 } =
                  computedValues.values[idx] || {};

                const isLast = idx === RecipeArray.fields.length - 1;
                const isOnlyOne = RecipeArray.fields.length === 1;

                return (
                  <TableRow key={field.id} className="[&>td]:py-0.5">
                    <TableCell className="border-r px-1 text-start text-xs">
                      {idx + 1}
                    </TableCell>

                    <TableCell className="truncate">
                      <SelectFieldWithSearch2
                        fieldName={`recipe.${idx}.nameId`}
                        options={dataOptions}
                        onValueChange={(value: string) => {
                          const product = dataProduct.find(
                            (item) => item.id?.toString() === value,
                          );

                          form.setValue(
                            `recipe.${idx}.name`,
                            product?.name ?? "",
                          );
                          form.setValue(
                            `recipe.${idx}.unit`,
                            product?.unit ?? "",
                          );
                        }}
                        className="h-7 min-w-16 border-0 p-0 text-xs md:p-2 md:text-sm"
                      />
                    </TableCell>

                    <TableCell className="border-x">
                      <input
                        {...form.register(`recipe.${idx}.unit`)}
                        className="h-7 w-full text-center text-xs"
                      />
                    </TableCell>

                    <TableCell className="border-x md:hidden">
                      <NumericInput
                        fieldName={`recipe.${idx}.quantity`}
                        className="h-7 w-full rounded-none border-0 p-0 text-center shadow-none"
                      />
                    </TableCell>
                    <TableCell className="hidden border-x md:table-cell">
                      <input
                        {...form.register(`recipe.${idx}.quantity`)}
                        className="h-7 w-full rounded-none border-0 text-center shadow-none"
                      />
                    </TableCell>

                    <TableCell className="border-x text-center text-xs md:text-sm">
                      {neto?.toFixed(4)}
                    </TableCell>

                    <TableCell className="border-x text-center text-xs md:text-sm md:font-bold">
                      {bruto2?.toFixed(4)}
                    </TableCell>

                    <TableCell className="border-x text-center text-xs md:text-sm">
                      {neto2?.toFixed(4)}
                    </TableCell>

                    {isEdit && (
                      <TableCell className={cn("text-end print:hidden")}>
                        <div className="flex justify-between gap-2">
                          <Trash2Icon
                            className="h-4 w-4 cursor-pointer text-red-700"
                            onClick={() =>
                              isOnlyOne
                                ? RecipeArray.replace({
                                    nameId: "",
                                    name: "",
                                    unit: "",
                                    quantity: "",
                                    coefficient: "1",
                                  })
                                : RecipeArray.remove(idx)
                            }
                          />

                          {isLast && (
                            <PlusIcon
                              className="h-4 w-4 cursor-pointer text-green-700"
                              onClick={() =>
                                RecipeArray.append({
                                  nameId: "",
                                  name: "",
                                  unit: "",
                                  quantity: "",
                                  coefficient: "1",
                                })
                              }
                            />
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })}

              <TableRow className="md:font-semibold">
                <TableCell colSpan={3} className="text-end">
                  Итого, кг
                </TableCell>
                <TableCell className="text-center">
                  {computedValues.totals.totalBruto.toFixed(2)}
                </TableCell>
                <TableCell className="text-center">
                  {computedValues.totals.totalNeto.toFixed(2)}
                </TableCell>
                <TableCell className="text-center">
                  {computedValues.totals.totalBruto_2.toFixed(2)}
                </TableCell>
                <TableCell className="text-center">
                  {computedValues.totals.totalNeto_2.toFixed(2)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        <div>
          <Label className="my-2">Технология приготовления:</Label>
          <Textarea
            className="resize-none p-4 text-xs"
            {...form.register("description")}
          />
        </div>
      </div>
    </FormWrapper>
  );
}
