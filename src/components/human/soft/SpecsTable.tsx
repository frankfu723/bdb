import TechnicalSpecifications from '@/components/products/TechnicalSpecifications';
import HumanOxygenDimensions from './HumanOxygenDimensions';

import {
  HUMAN_SOFT_UNIFIED_SPECS,
} from '@/data/regional/products/oxygen-specifications';

// ==================================================
// HUMAN SOFT OXYGEN SPECIFICATIONS
// ==================================================

export default function SpecsTable({
  wide = false,
}: {
  wide?: boolean;
}) {
  return (
    <TechnicalSpecifications
      groups={HUMAN_SOFT_UNIFIED_SPECS}
      overview={<HumanOxygenDimensions />}
      className={wide ? '!max-w-none' : ''}
    />
  );
}