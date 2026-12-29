import LocationDirectory from '@/components/locations/LocationDirectory';

import { humans } from '@/data/humans';

export default function GymsPage() {
  return (
    <LocationDirectory
      kind="human"
      items={humans}
    />
  );
}
