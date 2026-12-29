import { IS_CHINA } from '@/config/site';

import type { PartnerRegion } from '@/types/locations';

import { hospitalDetails } from './hospitalDetails';

function buildTaiwanPartnerRegions(): PartnerRegion[] {
  const groups = new Map<string, PartnerRegion>();

  for (const [name, detail] of Object.entries(hospitalDetails)) {
    let group = groups.get(detail.region);

    if (!group) {
      group = {
        region: detail.region,
        items: [],
      };

      groups.set(detail.region, group);
    }

    group.items.push({
      name,
      url: detail.siteUrl || '',
    });
  }

  return Array.from(groups.values());
}

export const partnerRegions: PartnerRegion[] =
  IS_CHINA
    ? []
    : buildTaiwanPartnerRegions();
