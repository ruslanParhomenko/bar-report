"use server";

import { TECH_CARD_ACTION_TAG } from "@/constants/action-tag";
import { CalculationCardType } from "@/features/card-view/model/schema";
import { dbCardAdmin } from "@/lib/firebase-admin-card";
import { updateTag } from "next/cache";

const actionTag = TECH_CARD_ACTION_TAG;

export async function updateCard(
  id: string,
  data: Omit<CalculationCardType, "id">,
) {
  if (!id) throw new Error("KEY_REQUIRED");
  const docRef = dbCardAdmin.collection(actionTag).doc(id);

  await docRef.update(data);

  updateTag(actionTag);

  return docRef.id;
}
