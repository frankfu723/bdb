import { IS_CHINA } from '@/config/site';
import { CHIP_LINKS, OXY_LINKS, type NavLink } from '@/data/regional/header';
import { CN_RFID_ACCESSORIES_HREF } from '@/data/regional/products/cn-rfid-catalog';

type ProductNavigationGroup = {
  id: 'applications' | 'components' | 'oxygen';
  title: string;
  subtitle: string;
  links: NavLink[];
};

const componentHrefs = new Set([
  '/products/chip-series/pet/glass-tube',
  CN_RFID_ACCESSORIES_HREF,
]);

// Share the same regional link data across desktop and mobile menus.
export const CN_PRODUCT_MENU_GROUPS: ProductNavigationGroup[] = IS_CHINA
  ? [
      {
        id: 'applications',
        title: 'RFID 行业应用',
        subtitle: 'Industry Applications',
        links: CHIP_LINKS.filter((item) => !componentHrefs.has(item.href)),
      },
      {
        id: 'components',
        title: 'RFID 产品与组件',
        subtitle: 'Products & Components',
        links: CHIP_LINKS.filter((item) => componentHrefs.has(item.href)),
      },
      {
        id: 'oxygen',
        title: '氧舱系统',
        subtitle: 'Oxygen Systems',
        links: OXY_LINKS,
      },
    ]
  : [];
