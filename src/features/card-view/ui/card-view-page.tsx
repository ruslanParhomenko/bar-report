"use client";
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
import { useEdit } from "@/providers/edit-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const unitLabel = (u?: string) => (u ? (UNIT_LABEL[u] ?? u) : "—");
const fmt = (n: number) => (Number.isFinite(n) ? n.toFixed(4) : "—");

export default function CardViewPage({
  dataCardById,
  coefficients,
  id,
}: {
  dataCardById: CalculationCardType;
  coefficients: Map<string, string>;
  id: string;
}) {
  const { isEdit } = useEdit();
  const router = useRouter();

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

  const totalGross = rows.reduce((sum, r) => {
    return sum + Number(r.quantity);
  }, 0);

  const totalNet = rows.reduce((sum, r) => {
    const coefficient = Number(coefficients.get(r.nameId)) || 1;
    return sum + Number(r.quantity) * coefficient;
  }, 0);

  const handleEdit = (idCard: string) => {
    router.push(`/card-edit/${idCard}`);
  };

  useEffect(() => {
    if (isEdit && id) {
      handleEdit(id);
    }
  }, [isEdit, id]);

  return (
    <section className="bg-background text-foreground mx-auto flex h-full max-w-full flex-col overflow-auto py-0.5 shadow-xl lg:w-[210mm] lg:px-[10mm]">
      <header className="shrink-0">
        <h1 className="my-3 text-xl leading-tight font-bold capitalize">
          {dataCardById?.name || "Без названия"}
        </h1>
      </header>

      <dl className="grid shrink-0 grid-cols-3 overflow-hidden p-2 text-sm">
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

      <div className="mt-2 shrink-0">
        <Table className="table-auto text-[12px]">
          <TableHeader>
            <TableRow className="[&_th]:h-6">
              <TableHead colSpan={4} className="text-center"></TableHead>
              <TableHead
                colSpan={2}
                className="text-gn border-r pr-2 text-center"
              >
                Нетто
              </TableHead>
              <TableHead colSpan={2} className="pr-2 text-center">
                Брутто
              </TableHead>
            </TableRow>
            <TableRow className="bg-muted/60 hover:bg-muted/60 [&>th]:h-7">
              <TableHead className="text-center lg:w-8">№</TableHead>
              <TableHead className="lg:w-12">Код</TableHead>
              <TableHead className="text-center lg:w-12">Ед.</TableHead>
              <TableHead className="lg:w-12">Ингредиент</TableHead>
              <TableHead className="text-gn/60 border-r pr-2 text-center lg:w-24">
                1
                {Object.keys(UNIT_LABEL).includes(
                  dataCardById?.weight ? dataCardById.weight : "",
                )
                  ? UNIT_LABEL[dataCardById?.weight as keyof typeof UNIT_LABEL]
                  : " порций"}
              </TableHead>
              <TableHead className="text-gn pr-2 text-center lg:w-24">
                {dataCardById.portion}
                {Object.keys(UNIT_LABEL).includes(
                  dataCardById?.weight ? dataCardById.weight : "",
                )
                  ? UNIT_LABEL[dataCardById?.weight as keyof typeof UNIT_LABEL]
                  : " порций"}
              </TableHead>
              <TableHead className="pr-2 text-center lg:w-24">
                1
                {Object.keys(UNIT_LABEL).includes(
                  dataCardById?.weight ? dataCardById.weight : "",
                )
                  ? UNIT_LABEL[dataCardById?.weight as keyof typeof UNIT_LABEL]
                  : " порций"}
              </TableHead>
              <TableHead className="pr-2 text-center lg:w-24">
                {dataCardById.portion}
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
              const coefficient = Number(coefficients.get(r.nameId)) || 1;

              const gross = Number(r.quantity);
              const net = gross * coefficient;

              if (gross === 0.0) {
                return (
                  <TableRow
                    key={`${r.nameId}-${i}`}
                    className="even:bg-muted/30 [&>td]:py-1"
                  >
                    <TableCell colSpan={6}></TableCell>
                  </TableRow>
                );
              }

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
                  <TableCell className="text-gn/60 text-center tabular-nums">
                    {fmt(net)}
                  </TableCell>
                  <TableCell className="text-gn border-r text-center font-semibold tabular-nums">
                    {fmt(net * portions)}
                  </TableCell>

                  <TableCell className="text-muted-foreground text-center tabular-nums">
                    {fmt(gross)}
                  </TableCell>
                  <TableCell className="text-center font-semibold tabular-nums">
                    {fmt(gross * portions)}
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
              <TableRow className="bg-muted/60 font-bold [&>td]:py-1">
                <TableCell colSpan={4} className="text-center">
                  ИТОГО:
                </TableCell>
                <TableCell className="text-gn/60 pr-2 text-center tabular-nums">
                  {fmt(totalNet)}
                </TableCell>
                <TableCell className="text-gn border-r pr-2 text-center font-semibold tabular-nums">
                  {fmt(totalNet * portions)}
                </TableCell>

                <TableCell className="text-muted-foreground pr-2 text-center tabular-nums">
                  {fmt(totalGross)}
                </TableCell>
                <TableCell className="pr-2 text-center font-semibold tabular-nums">
                  {fmt(totalGross * portions)}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {dataCardById?.description && (
        <div className="mt-auto shrink-0 pt-6">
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
