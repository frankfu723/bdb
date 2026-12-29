import TechnicalSpecifications from '@/components/products/TechnicalSpecifications';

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
      className={wide ? '!max-w-none' : ''}
    />
  );
}