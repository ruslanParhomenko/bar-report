"use client";

import { QuantityInput } from "@/components/input-form/quanty-input";
import TextInput from "@/components/input-form/text-input";
import SelectInput from "@/components/select/select-input";
import FormWrapper from "@/components/wrapper/form-wrapper";
import {
  CATEGORY_PRODUCT,
  CATEGORY_UNIT,
} from "@/features/product-edit/model/constants";
import { useProductForm } from "../hooks/use-product-form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

import { ADMIN } from "@/constants/roles";
import { ProductType } from "@/features/products/model/type";
import { useSession } from "next-auth/react";

export default function ProductEditPage({
  product,
  id,
}: {
  product?: ProductType;
  id?: string;
}) {
  const { form, onSubmit } = useProductForm(product, id);

  const { data } = useSession();

  const isAdmin = data?.user?.role === ADMIN;

  if (!isAdmin) {
    return null;
  }

  return (
    <FormWrapper form={form} onSubmit={onSubmit}>
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Редактирование продукта</CardTitle>
          </CardHeader>

          <CardContent>
            <Table className="table-fixed">
              <colgroup>
                <col className="w-[60%]" />
                <col className="w-[40%]" />
              </colgroup>

              <TableBody className="[&_td]:h-10 [&_td]:py-3 [&_tr]:h-10">
                <TableRow>
                  <TableCell className="font-medium">Продукт</TableCell>
                  <TableCell>
                    <TextInput fieldName="name" className="text-center" />
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell className="font-medium">Коэффициент</TableCell>
                  <TableCell>
                    <QuantityInput
                      numberOfDecimals={2}
                      fieldName="coefficient"
                      className="text-center"
                    />
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell className="font-medium">Единица</TableCell>
                  <TableCell>
                    <SelectInput
                      fieldName="unit"
                      options={CATEGORY_UNIT}
                      className="justify-center"
                    />
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell className="font-medium">Категория</TableCell>
                  <TableCell>
                    <SelectInput
                      fieldName="category"
                      options={CATEGORY_PRODUCT}
                      className="justify-center"
                    />
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell className="font-medium">Номер ID</TableCell>
                  <TableCell>
                    <TextInput fieldName="id" className="text-center" />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </FormWrapper>
  );
}
