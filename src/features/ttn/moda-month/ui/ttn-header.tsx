import { MonthDaysCells } from "@/components/table/month-days-cells";
import { TableCell, TableHeader, TableRow } from "@/components/ui/table";
import { useMonthDays } from "@/hooks/use-month-days";

export default function TtnHeaderTable({
  setItemSearch,
}: {
  setItemSearch: (itemSearch: string) => void;
}) {
  const { monthDays, month } = useMonthDays();
  return (
    <TableHeader className="bg-background sticky top-0 left-0 z-12">
      <TableRow className="[&>td]:py-0 [&>td]:text-[11px]!">
        <TableCell>{month?.slice(0, 3) || ""}</TableCell>
        <TableCell />

        <TableCell>
          <input
            type="text"
            placeholder="...search"
            onChange={(e) => setItemSearch(e.target.value)}
            className="w-11 px-1 outline-none focus:ring-0 focus:outline-none focus-visible:ring-0"
          ></input>
        </TableCell>
        <TableCell />

        <MonthDaysCells monthDays={monthDays} className="min-w-7" />
      </TableRow>
    </TableHeader>
  );
}
