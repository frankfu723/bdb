import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';
import {
  CN_COMPANY_PROFILE as profile,
  CN_QUALIFICATIONS,
} from '@/data/regional/cn-company-profile';
import { ABOUT_CONTENT, ABOUT_ADVANTAGES } from '@/data/regional/about';

const CONTAINER = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12';
const SECTION = 'py-12 sm:py-16 lg:py-20';
const ANCHOR = 'scroll-mt-[calc(var(--site-header-height,140px)_+_20px)]';
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#557D6C]';

function Heading({ id, label, title, description }: { id?: string; label: string; title: string; description?: string }) {
  return <div className="max-w-3xl">
    <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#557D6C]">{label}</p>
    <h2 id={id} className="mt-3 text-[28px] font-semibold leading-tight tracking-tight text-[#0C3028] sm:text-[36px]">{title}</h2>
    {description && <p className="mt-4 text-[15px] leading-7 text-[#64736B] sm:text-base">{description}</p>}
  </div>;
}

function Qualifications() {
  return (
    <section id="qualifications" aria-labelledby="qualifications-title" className={`${ANCHOR} ${SECTION} bg-[#F1F5F2]`}>
      <div className={CONTAINER}>
        <Heading id="qualifications-title" label="Qualifications" title="企业资质" />
        <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-5 lg:grid-cols-4">
          {CN_QUALIFICATIONS.map(item => (
            <figure key={item.src} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#DCE5DF] bg-white">
              <div className="relative aspect-[5/6] w-full bg-[#F8FAF8]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 639px) 44vw, (max-width: 1023px) 43vw, 23vw"
                  className="object-contain p-2.5 sm:p-4"
                />
              </div>
              <figcaption className="flex min-h-[64px] flex-1 items-center justify-center border-t border-[#E1E8E3] px-2 py-3 text-center text-xs font-medium leading-relaxed text-[#0C3028] sm:px-3 sm:text-sm">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-xs leading-6 text-[#64736B]">MPT17 符合性及检测文件仅对应相关型号与送检样品。</p>
      </div>
    </section>
  );
}

export default function ChinaAboutPage() {
  return <div className="w-full bg-white font-sans text-[#33443D]">
    <section className="bg-[#F1F5F2]">
      <div className={`${CONTAINER} py-10 sm:py-14 lg:py-16`}>
        <nav aria-label="当前位置" className="mb-7 flex items-center gap-3 text-xs text-[#64736B]"><Link href="/" className={FOCUS}>首页</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-[#0C3028]">关于硕电</span></nav>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[.18em] text-[#557D6C]">{profile.englishName}</p>
            <h1 className="mt-4 text-[36px] font-semibold leading-[1.25] tracking-tight text-[#0C3028] sm:text-[46px] lg:text-[52px]">深耕 RFID 技术，<br className="hidden sm:block" />专注精密制造</h1>
            <p className="mt-5 text-lg font-semibold text-[#557D6C]">{profile.name}</p>
            {profile.introduction.map(p => <p key={p} className="mt-4 text-[15px] leading-[1.9] text-[#64736B]">{p}</p>)}
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#qualifications" className={`inline-flex min-h-12 items-center gap-2 rounded-md bg-[#0C3028] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245344] ${FOCUS}`}>查看企业资质<ArrowRightIcon aria-hidden="true" className="h-4 w-4" /></a>
              <a href="#business-focus" className={`inline-flex min-h-12 items-center gap-2 rounded-md border border-[#0C3028] px-5 py-3 text-sm font-semibold text-[#0C3028] ${FOCUS}`}>探索核心业务</a>
            </div>
          </div>
          <figure className="min-w-0">
            <Image
              src={profile.image}
              alt={profile.imageAlt}
              width={profile.imageWidth}
              height={profile.imageHeight}
              preload
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="block h-auto w-full rounded-xl"
            />
            <figcaption className="mt-3 text-xs text-[#64736B]">{profile.name}</figcaption>
          </figure>
        </div>
        <div className="mt-9 grid grid-cols-3 divide-x divide-[#DCE5DF] overflow-hidden rounded-xl border border-[#DCE5DF] bg-white">
          {profile.facts.map(item => <div key={item.label} className="min-w-0 px-2.5 py-4 sm:px-6 sm:py-7"><div className="flex flex-wrap items-baseline gap-x-1"><span className="text-[clamp(1.25rem,5vw,2rem)] font-semibold tabular-nums tracking-tight text-[#0C3028] sm:text-[40px]">{item.value}</span><span className="text-xs font-semibold text-[#557D6C] sm:text-sm">{item.unit}</span></div><p className="mt-1 text-[11px] font-medium leading-5 text-[#64736B] sm:text-sm">{item.label}</p></div>)}
        </div>
      </div>
    </section>
    <section id="business-focus" aria-labelledby="business-title" className={`${ANCHOR} ${SECTION}`}>
      <div className={CONTAINER}>
        <Heading id="business-title" label="Industry Applications" title="面向多行业的 RFID 产品与应用" description="围绕芯片技术、精密封装、温度感测、电子标签及读取设备，服务不同产业的识别和追溯需求。" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.industries.map(item => <Link href={item.href} key={item.href} className={`group flex min-w-0 flex-col rounded-xl border border-[#DCE5DF] p-5 hover:border-[#91B6A7] sm:p-6 ${FOCUS}`}><ArrowUpRightIcon aria-hidden="true" className="ml-auto h-5 w-5 text-[#557D6C]" /><h3 className="mt-3 text-xl font-semibold text-[#0C3028]">{item.title}</h3><p className="mt-3 flex-1 text-sm leading-7 text-[#64736B]">{item.desc}</p><span className="mt-5 text-sm font-semibold text-[#0C3028]">了解产品</span></Link>)}
        </div>
      </div>
    </section>
    <section aria-labelledby="manufacturing-title" className="border-y border-[#E1E8E3] bg-[#F8FAF8]">
      <div className={`${CONTAINER} ${SECTION}`}>
        <Heading id="manufacturing-title" label="Research & Manufacturing" title="研发创新与精密制造" description="依托集团智能装备与自动化制造资源，以及来自台湾的研发与技术支持团队，持续完善产品技术及制造能力。" />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {[{ title: '精密封装与生产工艺', src: profile.manufacturingImage, alt: '硕电精密制造设备与生产环境', text: ABOUT_CONTENT.quality.paragraphs }, { title: '技术积累与行业应用', src: profile.technologyImage, alt: '硕电精密制造与封装技术', text: ABOUT_CONTENT.technology.paragraphs }].map(item => <article key={item.title} className="overflow-hidden rounded-xl border border-[#DCE5DF] bg-white"><div className="relative aspect-[16/9] overflow-hidden bg-[#E1E8E3]"><Image src={item.src} alt={item.alt} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-contain object-center" /></div><div className="p-6"><h3 className="text-xl font-semibold text-[#0C3028]">{item.title}</h3>{item.text.map(paragraph => <p key={paragraph} className="mt-3 text-sm leading-7 text-[#64736B]">{paragraph}</p>)}</div></article>)}
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_ADVANTAGES.map(item => <article key={item.title} className="rounded-lg border border-[#DCE5DF] bg-white p-5"><h3 className="text-base font-semibold text-[#0C3028]">{item.title}</h3><p className="mt-2 text-sm leading-7 text-[#64736B]">{item.desc}</p></article>)}
        </div>
      </div>
    </section>
    <Qualifications />
    <section id="company-vision" aria-labelledby="company-vision-title" className="border-t border-[#E1E8E3] bg-white">
      <div className={`${CONTAINER} py-14 text-center sm:py-20 lg:py-24`}>
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#557D6C]">企业愿景 · OUR VISION</p>
          <h2 id="company-vision-title" className="mt-4 text-[26px] font-semibold leading-[1.4] tracking-tight text-[#0C3028] sm:text-[34px] lg:text-[38px]">
            以技术驱动创新，<wbr />以制造创造长期价值
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-8 text-[#64736B] sm:text-base">{ABOUT_CONTENT.vision.description}</p>
        </div>
      </div>
    </section>
  </div>;
}
