import { useTranslations } from "next-intl";
import {
  Armchair,
  Bath,
  BedDouble,
  BookOpen,
  CarFront,
  CookingPot,
  DoorOpen,
  Droplets,
  Fence,
  Flame,
  House,
  Mountain,
  Network,
  ParkingCircle,
  Refrigerator,
  ShowerHead,
  Snowflake,
  Sofa,
  Table2,
  Trees,
  Tv,
  Utensils,
  UsersRound,
  WashingMachine,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { humanize } from "@/lib/text";

const amenityIcons: Record<string, LucideIcon> = {
  "air-conditioning": Snowflake,
  bbq: Flame,
  coveredParking: ParkingCircle,
  coveredOutdoorEntertainmentArea: Utensils,
  coveredOutdoorLounge: Armchair,
  entirePrivateHome: House,
  "family-friendly": UsersRound,
  fencedProperty: Fence,
  forestSetting: Trees,
  forestViews: Trees,
  fullyEquippedKitchen: CookingPot,
  "fully-equipped-kitchen": CookingPot,
  hammock: Armchair,
  hotWater: Droplets,
  minibar: Refrigerator,
  outdoorDiningArea: Utensils,
  openConcept: DoorOpen,
  outdoorShower: ShowerHead,
  "on-site-parking": CarFront,
  pingPongTable: Table2,
  pool: Waves,
  privateBedrooms: BedDouble,
  privateJacuzzi: Bath,
  privateParking: CarFront,
  readingArea: BookOpen,
  riverAccess: Waves,
  riverSounds: Waves,
  riversideSetting: Waves,
  separateLivingArea: Sofa,
  smartTVs: Tv,
  "tropical-garden": Trees,
  suspendedNet: Network,
  treetopJacuzzi: Bath,
  uncoveredParking: CarFront,
  volcanoViewsWeatherPermitting: Mountain,
  washer: WashingMachine,
};

export function AmenityList({ amenities }: { amenities: string[] }) {
  const t = useTranslations("amenities");
  return (
    <ul className="mt-6 grid grid-cols-2 gap-x-8 sm:grid-cols-3">
      {amenities.map((a) => {
        const Icon = amenityIcons[a];
        return (
          <li key={a} className="flex items-start gap-3 border-b border-line py-3.5 text-[0.9375rem] text-charcoal">
            {Icon && <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-mist" strokeWidth={1.5} />}
            <span>{t.has(a) ? t(a) : humanize(a)}</span>
          </li>
        );
      })}
    </ul>
  );
}
