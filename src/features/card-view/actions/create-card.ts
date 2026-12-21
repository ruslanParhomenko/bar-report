"use server";

import { invalidateEverywhere } from "@/app/actions/invalidateEverywhere/invalidate-everywhere";
import { TECH_CARD_ACTION_TAG } from "@/constants/action-tag";
import { CalculationCardType } from "@/features/card-view/model/schema";
import { dbCardAdmin } from "@/lib/firebase-admin-card";
import { updateTag } from "next/cache";

const actionTag = TECH_CARD_ACTION_TAG;

export async function createCard(data: CalculationCardType) {
  if (!data.id) throw new Error("KEY_REQUIRED");
  const docRef = dbCardAdmin.collection(actionTag).doc(data.id);

  const snapshot = await docRef.get();
  if (snapshot.exists) throw new Error("KEY_EXISTS");
  await docRef.set({
    name: data.name,
    unit: data.unit,
    category: data.category,
    weight: data.weight,
    expirationPeriod: data.expirationPeriod,
    portion: data.portion,
    description: data.description || "",
    recipe:
      data.recipe.map((r) => ({
        coefficient: r.coefficient,
        name: r.name,
        nameId: r.nameId,
        quantity: r.quantity,
        unit: r.unit,
      })) || [],
  });

  updateTag(actionTag);

  await invalidateEverywhere(actionTag);

  return docRef.id;
}
