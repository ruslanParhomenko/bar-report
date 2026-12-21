"use client";

import { PlusIcon, Trash2Icon } from "lucide-react";
import { useCallback, useEffect, useMemo } from "react";
import { UseFormReturn, useWatch } from "react-hook-form";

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

import { CalculationCardType } from "@/features/card-view/model/schema";

import { cn } from "@/lib/utils";

import NumericInput from "@/components/input-controlled/numeric-input";
import { QuantityInput } from "@/components/input-form/quanty-input";
import SelectFieldWithSearch from "@/components/input-form/select-with-search";
import TextInput from "@/components/input-form/text-input";
import SelectInput from "@/components/select/select-input";
import FormWrapper from "@/components/wrapper/form-wrapper";
import { ADMIN } from "@/constants/roles";
import useCardForm from "@/features/card-view/hooks/use-card-form";
import { CATEGORY } from "@/features/card-view/model/constants";
import { ProductType } from "@/features/products/model/type";
import { useSession } from "next-auth/react";

export default function CardEditPage({
  dataCardById,
  products,
}: {
  dataCardById?: CalculationCardType;
  products: ProductType[];
}) {
  const { form, recipeArray, onSubmit } = useCardForm({ dataCardById });

  const { data } = useSession();

  const isAdmin = data?.user?.role === ADMIN;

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

  const productCoef = new Map(products.map((p) => [p.id, p.coefficient]));

  const computedValues = useMemo(() => {
    let totalNeto = 0;
    let totalBruto = 0;
    let totalBruto_2 = 0;
    let totalNeto_2 = 0;

    const values = recipe.map((r) => {
      const weight = Number(r.quantity || 0);
      const coefficient = Number(productCoef.get(r?.nameId || "") || 1);
      const unit = r.unit || "";

      const neto = weight * coefficient;
      const bruto2 = weight * +portion;
      const neto2 = weight * +portion * coefficient;

      totalBruto += weight;
      totalNeto += neto;
      totalBruto_2 += bruto2;
      totalNeto_2 += neto2;

      return { neto, bruto2, neto2, coefficient, unit };
    });

    return {
      values,
      totals: { totalNeto, totalBruto, totalNeto_2, totalBruto_2 },
    };
  }, [recipe, portion, products]);

  const productsOptions = useMemo(() => {
    return products.map((p) => ({
      label: p.name,
      value: p.id?.toString() || "",
    }));
  }, [products]);

  const params: [string, React.ReactNode, string][] = [
    ["Наименование", "name", "text"],
    ["Номер", "id", "text"],
    ["Категория", "category", "select"],
    ["Срок хранения", "expirationPeriod", "text"],
    ["Выход", "weight", "text"],
  ];

  const handleAddRow = useCallback(() => {
    const idx = recipeArray.fields.length;

    recipeArray.append(
      {
        nameId: "",
        name: "",
        unit: "",
        quantity: "",
        coefficient: "1",
      },
      { shouldFocus: false },
    );

    setTimeout(() => form.setFocus(`recipe.${idx}.nameId`), 0);
  }, [recipeArray, form]);

  useEffect(() => {
    if (!dataCardById) {
      setTimeout(() => form.setFocus("recipe.0.nameId"), 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Insert" || (e.ctrlKey && e.key === "Enter")) {
        e.preventDefault();
        handleAddRow();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleAddRow]);

  if (!isAdmin) {
    return null;
  }

  return (
    <FormWrapper
      form={form as unknown as UseFormReturn<CalculationCardType>}
      onSubmit={onSubmit}
    >
      <div className="flex h-[92dvh] flex-col p-2">
        <dl className="grid grid-cols-5 overflow-hidden p-2 text-sm">
          {params.map(([label, value, type], i) => (
            <div
              key={label}
              className="flex w-full flex-col items-center justify-between gap-2"
            >
              <dt className="text-muted-foreground text-xs">{label}</dt>
              {type === "text" ? (
                <TextInput
                  fieldName={value as string}
                  className="h-7 text-center"
                />
              ) : (
                <SelectInput
                  fieldName={value as string}
                  options={CATEGORY}
                  className="bg-border mb-2 h-7! min-w-30 justify-center!"
                />
              )}
            </div>
          ))}
        </dl>

        <div className="mt-4 flex-1">
          <Table className="table-auto md:table-fixed">
            <TableHeader>
              <TableRow>
                <TableHead className="w-6 md:w-8" />
                <TableHead className="w-30 md:w-60" />
                <TableHead className="w-6 md:w-12" />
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
                <TableHead className="w-14" />
              </TableRow>

              <TableRow>
                <TableHead className="w-6 border-r"></TableHead>
                <TableHead className="text-center text-xs md:text-sm">
                  продукт
                </TableHead>
                <TableHead className="w-16 border-x text-center">ед</TableHead>
                <TableHead className="w-16 border-x text-center">
                  коэф
                </TableHead>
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
                <TableHead className="w-18" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {recipeArray.fields.map((field, idx) => {
                const { neto, bruto2, neto2, coefficient, unit } =
                  computedValues.values[idx] || {};

                const isLast = idx === recipeArray.fields.length - 1;
                const isOnlyOne = recipeArray.fields.length === 1;

                return (
                  <TableRow
                    key={field.id}
                    className="[&>td]:py-0 [&>td]:text-xs"
                  >
                    <TableCell className="border-r px-1 text-start">
                      {idx + 1}
                    </TableCell>

                    <TableCell className="truncate" data-recipe-select={idx}>
                      <SelectFieldWithSearch
                        fieldName={`recipe.${idx}.nameId`}
                        data={productsOptions}
                        onValueChange={(value: string) => {
                          const product = products.find(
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
                        className="h-7 min-w-16 border-0 p-0 text-xs md:p-2"
                      />
                    </TableCell>

                    <TableCell className="border-x">{unit}</TableCell>
                    <TableCell className="border-x">{coefficient}</TableCell>

                    <TableCell className="border-x md:hidden">
                      <NumericInput
                        fieldName={`recipe.${idx}.quantity`}
                        className="h-7 w-full rounded-none border-0 p-0 text-center shadow-none"
                      />
                    </TableCell>
                    <TableCell className="hidden border-x md:table-cell">
                      <QuantityInput
                        fieldName={`recipe.${idx}.quantity`}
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

                    <TableCell className={cn("text-end print:hidden")}>
                      <div className="flex justify-between gap-4">
                        <Trash2Icon
                          className="size-3 cursor-pointer text-red-700"
                          onClick={() =>
                            isOnlyOne
                              ? recipeArray.replace({
                                  nameId: "",
                                  name: "",
                                  unit: "",
                                  quantity: "",
                                  coefficient: "1",
                                })
                              : recipeArray.remove(idx)
                          }
                        />

                        {isLast && (
                          <PlusIcon
                            className="size-3 cursor-pointer text-green-700"
                            onClick={handleAddRow}
                          />
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}

              <TableRow className="md:font-semibold">
                <TableCell colSpan={4} className="text-end">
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
