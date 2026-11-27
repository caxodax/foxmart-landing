import {
  BarChart3,
  Boxes,
  Building2,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
  Truck,
  Users,
  Utensils,
  Wallet,
} from "lucide-react";
import type { IconName } from "@/data/modules";

const ICON_MAP = {
  store: Store,
  "shopping-bag": ShoppingBag,
  boxes: Boxes,
  "refresh-cw": RefreshCw,
  "bar-chart": BarChart3,
  utensils: Utensils,
  truck: Truck,
  wallet: Wallet,
  users: Users,
  building: Building2,
  smartphone: Smartphone,
  "shield-check": ShieldCheck,
} as const;

export function ModuleIcon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
