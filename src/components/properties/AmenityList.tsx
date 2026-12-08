import { useTranslations } from "next-intl";
import {
  Bath,
  BedDouble,
  CarFront,
  CookingPot,
  DoorOpen,
  Network,
  ParkingCircle,
  ShowerHead,
  Sofa,
  Trees,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { humanize } from "@/lib/text";

const amenityIcons: Record<string, LucideIcon> = {
  coveredParking: ParkingCircle,
  forestSetting: Trees,
  forestViews: Trees,
  fullyEquippedKitchen: CookingPot,
  openConcept: DoorOpen,
  outdoorShower: ShowerHead,
  privateBedrooms: BedDouble,
  privateJacuzzi: Bath,
  privateParking: CarFront,
  riverAccess: Waves,
  riverSounds: Waves,
  riversideSetting: Waves,
  separateLivingArea: Sofa,
  suspendedNet: Network,
  treetopJacuzzi: Bath,
  uncoveredParking: CarFront,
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
