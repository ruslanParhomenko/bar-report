import {
  getAOByYear,
  getAOByYearAndMonth,
} from "@/features/finance/a-o/actions/get-ao";
import AoMonthPage from "@/features/finance/a-o/ui/month/ao-month-page";
import AoYearPage from "@/features/finance/a-o/ui/year/ao-year-page";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const { year, month, tab } = await searchParams;
  if (!year || !month || !tab) return null;

  if (tab === "ao-month") {
    const dataAoMonth = await getAOByYearAndMonth(
      year as string,
      month as string,
    );
    return <AoMonthPage dataAoMonth={dataAoMonth} />;
  }

  if (tab === "ao-year") {
    const dataAoYear = await getAOByYear(year as string);
    return <AoYearPage dataAoYear={dataAoYear} year={year as string} />;
  }

  return null;
}
