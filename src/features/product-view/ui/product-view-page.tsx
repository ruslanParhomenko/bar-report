"use client";
import { ProductType } from "@/features/products/model/type";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

import { PRODUCT_EDIT_MAIN_ROUTE } from "@/constants/route-tag";
import {
  CATEGORY_PRODUCT,
  CATEGORY_UNIT,
} from "@/features/product-edit/model/constants";
import { useEdit } from "@/providers/edit-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProductViewPage({
  dataProduct,
  productId,
}: {
  dataProduct: ProductType;
  productId: string;
}) {
  const { isEdit } = useEdit();
  const router = useRouter();
  const unit =
    CATEGORY_UNIT.find((item) => item.value === dataProduct.unit)?.label ??
    dataProduct.unit;

  const category =
    CATEGORY_PRODUCT.find((item) => item.value === dataProduct.category)
      ?.label ?? dataProduct.category;

  const handleEdit = (idCard: string) => {
    router.push(`/${PRODUCT_EDIT_MAIN_ROUTE}/${idCard}`);
  };

  useEffect(() => {
    if (isEdit && productId) {
      handleEdit(productId);
    }
  }, [isEdit, productId]);

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>{dataProduct.name}</CardTitle>
        </CardHeader>

        <CardContent>
          <Table className="table-fixed">
            <colgroup>
              <col className="w-[60%]" />
              <col className="w-[40%]" />
            </colgroup>

            <TableBody className="[&_td]:py-3 [&_tr]:h-12">
              <TableRow>
                <TableCell className="font-medium">Коэффициент</TableCell>
                <TableCell>{dataProduct.coefficient}</TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="font-medium">Единица</TableCell>
                <TableCell>{unit}</TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="font-medium">Категория</TableCell>
                <TableCell>{category}</TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="font-medium">Номер ID</TableCell>
                <TableCell>{productId}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
