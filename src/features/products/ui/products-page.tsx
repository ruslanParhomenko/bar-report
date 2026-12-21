"use client";

import { useEffect, useRef, useState } from "react";

import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

import NameFilter from "@/components/chart/name-filter";
import {
  PRODUCT_EDIT_MAIN_ROUTE,
  PRODUCT_VIEW_MAIN_ROUTE,
} from "@/constants/route-tag";
import { useRouter } from "next/navigation";
import { CATEGORY_TYPE, type ProductType } from "../model/type";

const MIN_ROWS_DESKTOP = 32;
const MIN_ROWS_TABLET = 60;
const COL_MIN_WIDTH = 210;
const GAP = 16;
const BP_TABLET = 768;
const BP_DESKTOP = 1024;

function chunk<T>(arr: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  return [ref, width] as const;
}

function getRowsPerColumn(total: number, width: number) {
  if (!width || width < BP_TABLET) return Math.max(total, 1);

  const minRows = width < BP_DESKTOP ? MIN_ROWS_TABLET : MIN_ROWS_DESKTOP;
  const fitCols = Math.max(
    1,
    Math.floor((width + GAP) / (COL_MIN_WIDTH + GAP)),
  );

  return Math.max(minRows, Math.ceil(total / fitCols));
}

export default function ProductsPage({ data }: { data: ProductType[] }) {
  const router = useRouter();

  const [ref, width] = useWidth<HTMLDivElement>();

  const [activeTab, setActiveTab] = useState<
    (typeof CATEGORY_TYPE)[number] | "all"
  >("all");

  const [search, setSearch] = useState("");

  const filteredData = activeTab
    ? data.filter((item) => item.category === activeTab || activeTab === "all")
    : data;

  const rows = getRowsPerColumn(filteredData.length, width);
  const filteredColumns = chunk(filteredData, rows);

  const handleClick = () => {
    router.push(`/${PRODUCT_EDIT_MAIN_ROUTE}`);
  };

  const openProductCardById = (id: string) => {
    router.push(`/${PRODUCT_VIEW_MAIN_ROUTE}/${id}`);
  };

  return (
    <div ref={ref} className="mt-2 h-[90dvh] w-full overflow-auto">
      <div className="flex min-h-full flex-col">
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: `repeat(${filteredColumns.length || 1}, minmax(${COL_MIN_WIDTH}px, 1fr))`,
          }}
        >
          {filteredColumns.map((items, colIndex) => (
            <Table key={colIndex} className="table-auto">
              <TableBody>
                {items
                  .filter(
                    (product) =>
                      search === "" ||
                      product.id.includes(search.toLowerCase()),
                  )
                  .map((product, index) => (
                    <TableRow
                      key={product.id}
                      className="hover:bg-muted hover:[&>td]:text-rd! [&>td]:py-1"
                    >
                      <TableCell className="text-muted-foreground text-xs md:px-1">
                        {colIndex * rows + index + 1}
                      </TableCell>
                      <TableCell
                        onClick={() => openProductCardById(product.id)}
                        className="text-gr cursor-pointer truncate px-1 text-xs"
                      >
                        {product.name.slice(0, 12) +
                          (product.name.length > 12 ? "..." : "")}
                      </TableCell>
                      <TableCell className="text-bl text-xs md:px-1">
                        {product.id || "-"}
                      </TableCell>
                      <TableCell className="text-[10px] md:px-1">
                        {product.coefficient}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          ))}
        </div>
        <div className="bg-background sticky bottom-0 z-10 mt-auto flex items-center justify-center">
          <div className="my-0.5 grid w-full grid-cols-[80px_minmax(0,1fr)_80px]">
            <input
              type="text"
              placeholder="...search"
              onChange={(e) => setSearch(e.target.value)}
              className="text-rd min-w-0 px-1 text-xs outline-none"
            />

            <NameFilter
              names={["all", ...CATEGORY_TYPE] as readonly string[]}
              activeName={activeTab}
              onChange={(name) =>
                setActiveTab(name as (typeof CATEGORY_TYPE)[number] | "all")
              }
              isVisible={true}
              className="min-w-0 pb-0!"
            />

            <button
              onClick={handleClick}
              className="text-rd w-full cursor-pointer px-1 text-xs font-bold outline-none"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
