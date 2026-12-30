import TechnicalSpecifications from '@/components/products/TechnicalSpecifications';
import PetOxygenDimensions from './PetOxygenDimensions';

import {
  PET_OXY_UNIFIED_SPECS,
} from '@/data/regional/products/oxygen-specifications';

export default function SpecsTable({
  wide = false,
}: {
  wide?: boolean;
}) {
  return (
    <TechnicalSpecifications
      groups={PET_OXY_UNIFIED_SPECS}
      overview={<PetOxygenDimensions />}
      className={wide ? '!max-w-none' : ''}
    />
  );
}