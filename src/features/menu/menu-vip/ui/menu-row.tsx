import { NAME_TRANSLATIONS } from "@/features/menu/menu-vip/model/constants";
import { DataMenu } from "@/features/setting/model/type";
import { ValueOf } from "next/dist/shared/lib/constants";
import { CurrentLang, LocalTranslateFn } from "../model/types";

export function Row({
  item,
  t,
  currentLang,
}: {
  item: ValueOf<DataMenu>[number];
  t: LocalTranslateFn;
  currentLang: CurrentLang;
}) {
  if (!item.name && item.price == null) return null;

  const nameKey = NAME_TRANSLATIONS[currentLang];
  const name = item[nameKey];

  return (
    <div className="my-0 grid grid-cols-[4fr_1fr_auto] items-baseline gap-1 text-xs tracking-wider text-[#1a1a1a] md:gap-3 print:my-1.5">
      <span className="overflow-hidden whitespace-nowrap md:text-ellipsis">
        {name}
      </span>

      <span
        className="shrink-0 whitespace-nowrap text-[#777]"
        style={{ fontSize: "0.56rem" }}
      >
        {item.weight}
      </span>

      {item.price != null && (
        <span className="w-6 shrink-0 text-left font-semibold">
          {item.price}
        </span>
      )}
    </div>
  );
}
