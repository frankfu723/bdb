import { IS_CHINA } from '@/config/site';

import {
  HUMAN_SOFT_SPECS,
} from './human-soft';

import {
  PET_OXY_SPEC_GROUPS,
} from './pet-oxy';

const t = (tw: string, cn: string) =>
  IS_CHINA ? cn : tw;

// ==================================================
// SHARED TYPES
// ==================================================

export type SpecificationModelValue = {
  model: string;
  value: string;
};

export type SpecificationItem = {
  label: string;

  value:
    | string
    | null
    | undefined
    | SpecificationModelValue[];

  highlight?: boolean;
};

export type SpecificationGroup = {
  id: string;
  title: string;
  items: SpecificationItem[];
};

// ==================================================
// SHARED SPECIFICATION CATEGORIES
// ==================================================

const CATEGORIES = [
  {
    id: 'general',
    title: t('基本規格', '基本规格'),
  },
  {
    id: 'oxygen',
    title: t('壓力與製氧', '压力与制氧'),
  },
  {
    id: 'environment',
    title: t('環境與功能', '环境与功能'),
  },
  {
    id: 'control',
    title: t('控制與安全', '控制与安全'),
  },
] as const;

type CategoryId =
  (typeof CATEGORIES)[number]['id'];

// ==================================================
// SPECIFICATION CLASSIFICATION
// ==================================================

function getCategory(label: string): CategoryId {
  if (
    /壓力|压力|耐壓|耐压|製氧|制氧|氧濃度|氧浓度|分子篩|分子筛|運行方式|运行方式/.test(
      label,
    )
  ) {
    return 'oxygen';
  }

  if (
    /空調|空调|冷卻|冷却|製冷|制冷|溫度|温度|霧化|雾化|紅外|红外|光療|光疗|照明|護智燈|护智灯|殺菌|杀菌|抗菌|消毒/.test(
      label,
    )
  ) {
    return 'environment';
  }

  if (
    /控制|應急|应急|緊急|紧急|安全|狀態|状态|配件|艙門|舱门|滑軌|滑轨|報警|报警/.test(
      label,
    )
  ) {
    return 'control';
  }

  return 'general';
}

function groupSpecifications(
  items: SpecificationItem[],
): SpecificationGroup[] {
  return CATEGORIES.map((category) => ({
    id: category.id,

    title: category.title,

    items: items.filter(
      (item) => getCategory(item.label) === category.id,
    ),
  })).filter((group) => group.items.length > 0);
}

// ==================================================
// PROFESSIONAL PET OXYGEN CHAMBER
// ==================================================

export const PET_OXY_UNIFIED_SPECS:
  SpecificationGroup[] = PET_OXY_SPEC_GROUPS.map(
    (group, index) => ({
      id: CATEGORIES[index]?.id ?? `pet-${index}`,

      title: CATEGORIES[index]?.title ?? group.title,

      items: group.items,
    }),
  );

// ==================================================
// HUMAN SOFT OXYGEN CHAMBER
// ==================================================

export const HUMAN_SOFT_UNIFIED_SPECS =
  groupSpecifications(
    HUMAN_SOFT_SPECS.rows.map((row) => ({
      label: row.label,

      value: row.v
        .map((value, index) => ({
          model: HUMAN_SOFT_SPECS.headers[index + 1],

          value,
        }))
        .filter(
          (item) =>
            item.model &&
            item.value.trim() &&
            !['－', '—', '–', '-'].includes(
              item.value.trim(),
            ),
        ),

      highlight:
        /工作壓力|工作压力|氧濃度|氧浓度/.test(
          row.label,
        ),
    })),
  );

// ==================================================
// HOME PET OXYGEN CHAMBER
// ==================================================

type HomeSpecification = {
  label: string;
  value?: string | number | null;
};

export function getHomeOxygenSpecGroups(
  specifications: readonly HomeSpecification[],
): SpecificationGroup[] {
  return groupSpecifications(
    specifications.map((item) => {
      let value =
        item.value == null
          ? t('待確認', '待确认')
          : String(item.value);

      const isOxygenConcentration =
        /艙內氧濃度|舱内氧浓度/.test(item.label);

      if (
        isOxygenConcentration &&
        item.value != null &&
        !/不作為治療目標|不作为治疗目标/.test(value)
      ) {
        value +=
          '\n' +
          t(
            '實際濃度受測試條件、使用環境及設備配置影響，不作為治療目標。',
            '实际浓度受测试条件、使用环境及设备配置影响，不作为治疗目标。',
          );
      }

      return {
        label: item.label,

        value,

        highlight: isOxygenConcentration,
      };
    }),
  );
}