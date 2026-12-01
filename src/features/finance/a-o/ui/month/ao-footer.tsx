import { TableCell, TableFooter, TableRow } from "@/components/ui/table";
import { useMonthDays } from "@/hooks/use-month-days";
import { cn } from "@/lib/utils";

function Item({
  label,
  value,
  className,
}: {
  label: string;
  value: string | number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="font-bold">{label}:</span>
      <span className="ml-4 h-7 px-2 py-1.5 text-xs">{value}</span>
    </div>
  );
}

export default function AoFooterTable({
  moda,
  nbm,
  nori,
  bar,
  noriAo,
  barAo,
  cashAo,
}: {
  moda: string;
  nbm: string;
  nori: string;
  bar: string;
  noriAo: string;
  barAo: string;
  cashAo: string;
}) {
  const total = (
    Number(bar) +
    Number(nori) +
    Number(noriAo) +
    Number(barAo) -
    Number(cashAo)
  ).toFixed(2);
  const { monthDays } = useMonthDays();

  const diffAo = (Number(barAo) + Number(noriAo) - Number(cashAo)).toFixed(2);
  return (
    <TableFooter className="print:hidden">
      <TableRow className="h-16">
        <TableCell colSpan={monthDays.length}>
          <div className="text-gn flex items-center justify-center gap-4">
            <Item label="moda-diff" value={moda} className="text-red-500" />

            <Item label="nbm-diff" value={nbm} className="text-red-500" />

            <Item label="nori" value={nori} />

            <Item label="bar" value={bar} />

            <Item label="nori-ao" value={noriAo} />

            <Item label="bar-ao" value={barAo} />

            <Item label="cash-ao" value={cashAo} />

            <Item label="total" value={total} />

            <Item label="diff-ao" value={diffAo} className="text-red-500" />
          </div>
        </TableCell>
      </TableRow>
    </TableFooter>
  );
}
