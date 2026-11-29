import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UNIT_LABEL } from "@/features/card-view/model/constants";
import { CalculationCardType } from "@/features/tech-card/model/type";

const unitLabel = (u?: string) => (u ? (UNIT_LABEL[u] ?? u) : "—");
const fmt = (n: number) => (Number.isFinite(n) ? n.toFixed(4) : "—");

export default function CardViewPage({
  dataCardById,
}: {
  dataCardById: CalculationCardType;
}) {
  const rows = dataCardById?.recipe;
  const portions = Number(dataCardById?.portion) || 1;

  const params: [string, React.ReactNode][] = [
    ["Категория", `${dataCardById?.category || "—"}`],
    [
      "Срок хранения",
      dataCardById?.expirationPeriod
        ? `${dataCardById.expirationPeriod} ч`
        : "—",
    ],
    [
      "Выход",
      `${portions} ${
        Object.keys(UNIT_LABEL).includes(
          dataCardById?.weight ? dataCardById.weight : "",
        )
          ? UNIT_LABEL[dataCardById?.weight as keyof typeof UNIT_LABEL]
          : `порций __${dataCardById?.weight}`
      }`,
    ],
  ];

  const totalQuantity = rows.reduce((sum, r) => {
    const coef = Number(r.coefficient) || 1;
    return sum + Number(r.quantity) * coef;
  }, 0);

  return (
    <section className="bg-background text-foreground mx-auto flex h-full w-[210mm] max-w-full flex-col px-[10mm] py-0.5 shadow-xl">
      <header>
        <h1 className="my-6 text-2xl leading-tight font-bold capitalize">
          {dataCardById?.name || "Без названия"}
        </h1>
      </header>

      <dl className="grid grid-cols-3 overflow-hidden rounded-lg border p-2 text-sm">
        {params.map(([label, value], i) => (
          <div
            key={label}
            className={`flex items-center justify-between gap-2 px-3 py-1 ${
              i > 0 ? "border-l" : ""
            }`}
          >
            <dt className="text-muted-foreground text-xs">{label}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 overflow-auto rounded-lg border">
        <Table className="text-[12px]">
          <TableHeader>
            <TableRow>
              <TableHead colSpan={4} className="text-center"></TableHead>
              <TableHead colSpan={2} className="pr-2 text-center">
                Brutto
              </TableHead>
            </TableRow>
            <TableRow className="bg-muted/60 hover:bg-muted/60">
              <TableHead className="w-8 text-center">№</TableHead>
              <TableHead className="w-16">Код</TableHead>
              <TableHead className="w-12 text-center">Ед.</TableHead>
              <TableHead>Ингредиент</TableHead>
              <TableHead className="w-24 pr-2 text-right">
                {dataCardById.portion}
                {Object.keys(UNIT_LABEL).includes(
                  dataCardById?.weight ? dataCardById.weight : "",
                )
                  ? UNIT_LABEL[dataCardById?.weight as keyof typeof UNIT_LABEL]
                  : " порций"}
              </TableHead>
              <TableHead className="w-24 pr-2 text-right">
                1
                {Object.keys(UNIT_LABEL).includes(
                  dataCardById?.weight ? dataCardById.weight : "",
                )
                  ? UNIT_LABEL[dataCardById?.weight as keyof typeof UNIT_LABEL]
                  : " порций"}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r, i) => {
              const coef = Number(r.coefficient) || 1;
              const total = Number(r.quantity) * coef;
              return (
                <TableRow
                  key={`${r.nameId}-${i}`}
                  className="even:bg-muted/30 [&>td]:py-2"
                >
                  <TableCell className="text-muted-foreground text-center">
                    {i + 1}
                  </TableCell>
                  <TableCell className="text-muted-foreground font-mono text-[11px]">
                    {r.nameId}
                  </TableCell>
                  <TableCell className="text-center">
                    {unitLabel(r.unit)}
                  </TableCell>
                  <TableCell className="font-medium capitalize">
                    {r.name}
                  </TableCell>

                  <TableCell className="text-right font-semibold tabular-nums">
                    {fmt(total)}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-right tabular-nums">
                    {fmt(total / portions)}
                  </TableCell>
                </TableRow>
              );
            })}
            {rows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-muted-foreground py-8 text-center"
                >
                  Нет ингредиентов
                </TableCell>
              </TableRow>
            )}
            {rows.length > 0 && (
              <TableRow className="bg-muted/60 font-bold [&>td]:py-3">
                <TableCell colSpan={4} className="text-right">
                  ИТОГО:
                </TableCell>
                <TableCell className="pr-2 text-right tabular-nums">
                  {fmt(totalQuantity)}
                </TableCell>
                <TableCell className="pr-2 text-right tabular-nums">
                  {fmt(totalQuantity / portions)}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {dataCardById?.description && (
        <div className="mt-auto pt-6">
          <Separator className="mb-3" />
          <h2 className="text-muted-foreground text-[10px] tracking-wider uppercase">
            Технология приготовления
          </h2>
          <p className="mt-2 text-justify font-serif text-[12px] leading-relaxed tracking-wider whitespace-pre-line">
            {dataCardById?.description}
          </p>
        </div>
      )}
    </section>
  );
}
