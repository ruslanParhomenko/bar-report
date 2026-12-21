"use server";

import { invalidateEverywhere } from "@/app/actions/invalidateEverywhere/invalidate-everywhere";
import { PRODUCTS_ACTION_TAG } from "@/constants/action-tag";
import { ProductType } from "@/features/products/model/type";
import { dbCardAdmin } from "@/lib/firebase-admin-card";
import { updateTag } from "next/cache";

const actionTag = PRODUCTS_ACTION_TAG;
export async function createProduct(data: ProductType) {
  if (!data.id) throw new Error("KEY_REQUIRED");

  const docRef = dbCardAdmin.collection(actionTag).doc(data.id);

  const snapshot = await docRef.get();
  if (snapshot.exists) throw new Error("KEY_EXISTS");

  await docRef.set({
    name: data.name,
    coefficient: data.coefficient,
    unit: data.unit,
    category: data.category,
  });

  updateTag(actionTag);

  await invalidateEverywhere(actionTag);
  return docRef.id;
}

export async function updateProduct(id: string, data: Omit<ProductType, "id">) {
  if (!id) throw new Error("KEY_REQUIRED");

  const docRef = dbCardAdmin.collection(actionTag).doc(id);

  await docRef.update(data);
  updateTag(actionTag);
  await invalidateEverywhere(actionTag);
  return id;
}
