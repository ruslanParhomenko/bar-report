"use server";

import { PRODUCTS_ACTION_TAG } from "@/constants/action-tag";
import { ProductType } from "@/features/products/model/type";
import { dbCardAdmin } from "@/lib/firebase-admin-card";
import { unstable_cache } from "next/cache";

const actionTag = PRODUCTS_ACTION_TAG;

export async function _getProduct(id: string): Promise<ProductType | null> {
  const snapshot = await dbCardAdmin.collection(actionTag).doc(id).get();

  if (!snapshot.exists) return null;

  return snapshot.data() as ProductType;
}

export const getProduct = unstable_cache(_getProduct, [actionTag], {
  revalidate: false,
  tags: [actionTag],
});
