import { InsufficientRights } from "@/components/wrapper/insufficient-rights";
import { INFO_MAIN_ROUTE } from "@/constants/route-tag";
import {
  getDataPriceList,
  getDataStatusParameters,
} from "@/features/setting/actions/get-data-json";
import StatusMenu from "@/features/staff/info/ui/menu-status";
import {
  PriceListBarTable,
  PriceListCucinaTable,
} from "@/features/staff/info/ui/price-list-table";
import { requireTabAccess } from "@/lib/access";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ tab: string }>;
}) {
  const { tab } = await searchParams;
  if (!tab) return null;

  const { user } = await requireTabAccess(INFO_MAIN_ROUTE, tab);

  if (!user) {
    return <InsufficientRights />;
  }

  if (tab === "statusMenu") {
    const dataStatusParameters = await getDataStatusParameters();
    return <StatusMenu data={dataStatusParameters} />;
  }

  if (tab === "price-list-bar") {
    const priceList = await getDataPriceList();
    return <PriceListBarTable data={priceList} />;
  }

  if (tab === "price-list-cucina") {
    const priceList = await getDataPriceList();
    return <PriceListCucinaTable data={priceList} />;
  }

  return null;
}
