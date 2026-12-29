import TechnicalSpecifications from '@/components/products/TechnicalSpecifications';

import {
  PET_OXY_UNIFIED_SPECS,
} from '@/data/regional/products/oxygen-specifications';

export default function SpecsTable() {
  return (
    <TechnicalSpecifications
      groups={PET_OXY_UNIFIED_SPECS}
    />
  );
}