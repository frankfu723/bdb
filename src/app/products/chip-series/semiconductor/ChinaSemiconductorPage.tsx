import { CN_SEMICONDUCTOR } from '@/data/regional/products/cn-rfid';
import {
  RfidCardGrid,
  RfidPageHeading,
  RfidProductPhoto,
  RfidSection,
  RfidSectionHeading,
} from '@/components/products/RfidProductShowcase';

export default function ChinaSemiconductorPage() {
  const content = CN_SEMICONDUCTOR;

  return (
    <div className="w-full bg-white font-sans text-[#33443D]">
      <RfidSection>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <RfidPageHeading {...content} />
            <div className="mt-7 border-l-2 border-[#91B6A7] pl-5">
              <h2 className="font-semibold text-[#0C3028]">{content.featured.title}</h2>
              <p className="mt-2 text-sm leading-7 text-[#64736B]">
                {content.featured.description}
              </p>
            </div>
            <a
              href="#rfid-products"
              className="mt-7 inline-flex rounded-md bg-[#0C3028] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#265447] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#557D6C]"
            >
              查看配套产品
            </a>
          </div>
          <RfidProductPhoto
            photo={content.featured}
            sizes="(max-width: 1023px) 90vw, (max-width: 1279px) 44vw, 600px"
            preload
            className="rounded-2xl border border-[#E1E8E3]"
          />
        </div>
      </RfidSection>

      <RfidSection id="rfid-products" className="border-t border-[#E1E8E3]">
        <RfidSectionHeading
          title="RFID 晶圆管理配套产品"
          description="从晶圆载具、读取设备到电子货架，提供面向晶圆识别与存储管理的产品组合。"
        />
        <RfidCardGrid items={content.products} />
      </RfidSection>

      <RfidSection className="border-t border-[#E1E8E3] bg-[#F5F8F6]">
        <RfidSectionHeading
          title="自动化生产与检测设备"
          description="展示晶圆管理芯片生产、自动绕线、读写检测及封装测试相关设备。"
        />
        <RfidCardGrid items={content.equipment} columns="four" />
        <div className="mt-7 rounded-xl border border-[#DCE5DF] bg-white p-5 sm:p-6">
          <h3 className="font-semibold text-[#0C3028]">SiC 表面改性与减薄工艺</h3>
          <p className="mt-2 text-sm leading-7 text-[#64736B]">
            相关工艺环节包括激光表面改性、研磨减薄、臭氧清洗、白光干涉厚度测量、精磨及成品质量检验。
          </p>
        </div>
      </RfidSection>
    </div>
  );
}
