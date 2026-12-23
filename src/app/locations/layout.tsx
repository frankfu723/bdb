import { notFound } from 'next/navigation';

import {
  LOCATION_AVAILABILITY,
} from '@/data/regional/locations';

// ==================================================
// REGIONAL AVAILABILITY
// ==================================================

export default function LocationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!LOCATION_AVAILABILITY.enabled) {
    notFound();
  }

  return <>{children}</>;
}