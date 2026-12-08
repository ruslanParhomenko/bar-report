import { CurrentLang, LocalTranslateFn, MenuColumn } from "../model/types";
import { Section } from "./menu-section";

export function ColSingle({
  col,
  t,
  currentLang,
}: {
  col: MenuColumn;
  t: LocalTranslateFn;
  currentLang: CurrentLang;
}) {
  return (
    <div className="pb-3 md:h-full md:px-1">
      <h2
        className="text-center font-bold tracking-widest text-[#1a1a1a] uppercase"
        style={{ fontSize: "1rem" }}
      >
        {col.title ? t(col.title) : ""}
      </h2>

      {col.sections?.map((sec) => (
        <Section
          key={sec.id}
          section={sec}
          t={t}
          currentLang={currentLang ?? "ru"}
        />
      ))}
    </div>
  );
}
