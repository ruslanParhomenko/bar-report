"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import SinglePage from "@/features/menu/menu-vip/ui/menu-page";
import { DataMenu } from "@/features/setting/model/type";
import { ValueOf } from "next/dist/shared/lib/constants";
import { LOCAL_TRANSLATIONS, PAGE_1, PAGE_2, PAGE_3 } from "../model/constants";
import {
  CurrentLang,
  LocalTranslateFn,
  MenuSection,
  PageStructure,
} from "../model/types";

export default function MenuVipPage({ data }: { data: DataMenu | null }) {
  const [currentLang, setCurrentLang] = useState<CurrentLang>("ru");

  const globalT = useTranslations("Menu");

  if (!data) return null;

  const buildSections = (keys: readonly string[]): MenuSection[] => {
    return keys
      .filter((key) => data[key] && data[key].length > 0)
      .map((key) => {
        const items = data[key];
        const hasLabels = items.some((item) => !!item.label);

        if (hasLabels) {
          const subgroupsMap: DataMenu = {};
          const directItems: ValueOf<DataMenu> = [];

          items.forEach((item) => {
            if (item.label) {
              if (!subgroupsMap[item.label]) {
                subgroupsMap[item.label] = [];
              }
              subgroupsMap[item.label].push(item);
            } else {
              directItems.push(item);
            }
          });

          return {
            id: key,
            title: key,
            items: directItems.length > 0 ? directItems : undefined,
            subgroups: Object.entries(subgroupsMap).map(([label, sgItems]) => ({
              label,
              items: sgItems,
            })),
          };
        }

        return {
          id: key,
          title: key,
          items,
        };
      });
  };

  const pages: PageStructure[] = [
    {
      id: "page-1",
      columns: [
        {
          id: "col-1",
          sections: buildSections(PAGE_1),
        },
        {
          id: "col-2",
          sections: buildSections(PAGE_2),
        },
      ],
    },
    {
      id: "page-2",
      columns: [
        {
          id: "col-3",
          sections: buildSections(PAGE_3),
        },
        {
          id: "col-4",
          type: "cover",
          title: "menu_title",
          qrUrl: data.cover[0]?.qrUrl,
        },
      ],
    },
  ];

  const localT: LocalTranslateFn = (key: string) => {
    if (LOCAL_TRANSLATIONS[currentLang]?.[key]) {
      return LOCAL_TRANSLATIONS[currentLang][key];
    }
    try {
      return globalT(key);
    } catch {
      return key;
    }
  };

  const isRtl = currentLang === "he";

  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap"
      />

      <div className="no-print flex justify-center gap-4 pb-1">
        {["ro", "ru", "en", "he", "tr"].map((lang) => (
          <button
            key={lang}
            onClick={() => setCurrentLang(lang as CurrentLang)}
            className={`cursor-pointer rounded text-xs uppercase transition-all ${
              currentLang === lang ? "text-rd font-bold" : "text-bl"
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      <div
        className="flex h-[87dvh] max-w-[90dvw]"
        style={{
          fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
        }}
      >
        {pages.map((page, i) => (
          <div key={page.id} className="flex w-1/2 flex-col">
            <SinglePage
              page={page}
              label={i === 0 ? "Page 1" : "Page 2"}
              t={localT}
              isRtl={isRtl}
              currentLang={currentLang}
            />
          </div>
        ))}
      </div>
    </>
  );
}
