import LocationDirectory from '@/components/locations/LocationDirectory';

import { hospitals } from '@/data/hospitals';
import { hospitalDetails } from '@/data/hospitalDetails';

export default function PetHospitalsPage() {
  const items = hospitals.map((hospital) => ({
    ...hospital,
    ...(hospitalDetails[hospital.name] || {}),
    siteUrl:
      hospitalDetails[hospital.name]?.siteUrl ||
      hospital.url,
  }));

  return (
    <LocationDirectory
      kind="pet"
      items={items}
    />
  );
}
