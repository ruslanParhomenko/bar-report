import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { ROW_CASH_DATA } from "@/features/cash-month/model/constants";
import { GetCashData } from "@/features/cash-month/model/type";
import {
  CashSection,
  CashSubSection,
} from "@/features/cash-month/ui/view-mode/cash-body-view";
import { useMonthDays } from "@/hooks/use-month-days";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/utils/format-number";

const ROW_GROUP_BY_SECTIONS = Object.groupBy(ROW_CASH_DATA, (i) => i.section);

const HIDDEN_KEY_PRINT = [
  "cashBarByDay",
  "cashBarByDayBuffet",
  "visaTerminalByDay",
  "visaTerminalByDayBuffet",
] as const;

export default function CashRowView({
  rowsSection,
  dataCash,
  selectedDay,
  withTotal = true,
  withTotalByDay = true,
  diffRowSection,
  diffRowSubSection,
}: {
  rowsSection: CashSection;
  dataCash: GetCashData["cashData"] | undefined;
  selectedDay?: number;
  withTotal?: boolean;
  withTotalByDay?: boolean;
  diffRowSection?: CashSection;
  diffRowSubSection?: CashSubSection[];
}) {
  const { monthDays } = useMonthDays();

  const rowCashData = dataCash?.rowCashData;
  const rowsBySection = ROW_GROUP_BY_SECTIONS?.[rowsSection];

  const diffRowBySection =
    diffRowSection && ROW_GROUP_BY_SECTIONS?.[diffRowSection];

  const diffRowBySubSection =
    diffRowSubSection &&
    ROW_GROUP_BY_SECTIONS?.["1c"]?.filter((row) =>
      diffRowSubSection.includes(row.key as CashSubSection),
    );

  if (!rowsBySection) return null;

  const diffSectionTotal =
    diffRowBySection &&
    diffRowBySection?.reduce(
      (acc, row) =>
        acc +
        (rowCashData?.[row.key]?.reduce(
          (sum, val) => sum + Number(val || 0),
          0,
        ) ?? 0),
      0,
    );

  const diffSubSectionTotal =
    diffRowBySubSection &&
    diffRowBySubSection?.reduce(
      (acc, row) =>
        acc +
        (rowCashData?.[row.key]?.reduce(
          (sum, val) => sum + Number(val || 0),
          0,
        ) ?? 0),
      0,
    );

  const sectionTotal =
    rowsBySection?.reduce(
      (acc, row) =>
        acc +
        (rowCashData?.[row.key]?.reduce(
          (sum, val) => sum + Number(val || 0),
          0,
        ) ?? 0),
      0,
    ) ?? 0;

  const diff = diffRowSection ? sectionTotal - (diffSectionTotal ?? 0) : null;

  const diffBySubSection = diffRowSubSection
    ? sectionTotal - (diffSubSectionTotal ?? 0)
    : null;

  return (
    <TableBody className="hover:[&_tr]:border-foreground/30 [&_tr]:transition-colors">
      {rowsBySection.map((row: any) => {
        const rowValues = rowCashData?.[row.key];

        const total = rowValues
          ?.reduce((acc, val) => acc + Number(val || 0), 0)
          .toFixed(2);

        const isHiddenRow = HIDDEN_KEY_PRINT.includes(row.key);

        return (
          <TableRow
            key={row.key}
            className={cn(
              "h-7 border-y [&>td]:px-0.5 [&>td]:py-0 [&>td]:text-xs",
              isHiddenRow && "print:hidden",
            )}
          >
            <TableCell
              className={cn("border-r pr-2! text-right text-xs", row.colorText)}
            >
              {total}
            </TableCell>
            <TableCell
              className={cn(
                "bg-background sticky left-0 pl-1! text-left text-xs font-medium md:bg-transparent print:bg-transparent print:text-[10px]",
                row.colorText,
              )}
            >
              <span className="print:hidden">{row.label}</span>
              <span className="hidden print:inline">
                {row.label.slice(0, 11)}
              </span>
            </TableCell>

            {monthDays.map((_, dayIndex) => {
              const valueByDay = rowValues?.[dayIndex];

              return (
                <TableCell
                  key={dayIndex}
                  className={cn("border-x text-center text-xs", row.colorText)}
                >
                  <span className="print:hidden">
                    {formatNumber(valueByDay)}
                  </span>
                  <span className="hidden print:inline">
                    {Math.round(Number(valueByDay)) !== 0
                      ? Math.round(Number(valueByDay))
                      : ""}
                  </span>
                </TableCell>
              );
            })}
          </TableRow>
        );
      })}

      <TableRow className="h-10 border-0 [&>td]:py-0.5 [&>td]:align-top">
        <TableCell className="text-bl pr-2! text-right text-xs font-bold">
          <div className="flex flex-col">
            <span>{withTotal && formatNumber(sectionTotal)}</span>
            <span>{diffRowSection && !withTotal && formatNumber(diff)}</span>
            <span className="text-rd/30 text-[10px]">
              {diffRowSubSection && formatNumber(diffBySubSection)}
            </span>
          </div>
        </TableCell>

        <TableCell className="bg-background sticky left-0 text-left font-bold md:bg-transparent" />

        {monthDays.map((_, dayIndex) => {
          const dayTotal = rowsBySection.reduce(
            (sum, row) => sum + Number(rowCashData?.[row.key]?.[dayIndex] || 0),
            0,
          );

          const dayTotalByDiffSection = diffRowBySection?.reduce(
            (sum, row) => sum + Number(rowCashData?.[row.key]?.[dayIndex] || 0),
            0,
          );

          const dayTotalByDiffSubSection = diffRowBySubSection?.reduce(
            (sum, row) => sum + Number(rowCashData?.[row.key]?.[dayIndex] || 0),
            0,
          );

          const diffBySubSection = dayTotalByDiffSubSection
            ? dayTotal - dayTotalByDiffSubSection
            : "";

          const diffByDay = dayTotalByDiffSection
            ? dayTotal - dayTotalByDiffSection
            : "";
          const isSelected = selectedDay === dayIndex + 1;

          return (
            <TableCell
              key={dayIndex}
              className={cn(
                "text-bl px-0! text-center text-[11px] print:hidden",
                diffRowSection && "text-rd",
                isSelected && withTotalByDay && "text-rd font-bold",
              )}
            >
              <div className="flex flex-col">
                <span>{withTotalByDay && formatNumber(dayTotal)}</span>
                <span>
                  {diffRowSection && !withTotalByDay && formatNumber(diffByDay)}
                </span>
                <span className="text-rd/30 text-[10px]">
                  {diffRowSubSection && formatNumber(diffBySubSection)}
                </span>
              </div>
            </TableCell>
          );
        })}
      </TableRow>
    </TableBody>
  );
}
