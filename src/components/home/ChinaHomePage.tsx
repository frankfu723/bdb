import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRightIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';

import ContactSection from '@/components/ContactSection';
import ProductCarousel from '@/components/ProductCarousel';
import { CN_HOME } from '@/data/regional/cn-home';

const CONTAINER = 'mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12';
const SECTION = 'py-14 sm:py-16 lg:py-20';
const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#557D6C]';

function SectionHeading({
  title,
  description,
  action,
  id,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <h2 id={id} className="text-[28px] font-semibold leading-[1.35] tracking-tight text-[#0C3028] sm:text-[36px] lg:text-[40px]">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl text-[15px] leading-8 text-[#64736B] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 border-b border-[#0C3028] pb-2 text-sm font-semibold text-[#0C3028] transition-colors hover:border-[#557D6C] hover:text-[#557D6C] ${FOCUS}`}
    >
      {children}
      <ArrowRightIcon aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
    </Link>
  );
}

function Hero() {
  const { hero } = CN_HOME;
  return (
    <section aria-labelledby="cn-hero-title" className="overflow-hidden rounded-2xl bg-[#0B2520] text-white lg:rounded-3xl">
      <div className="grid items-stretch lg:grid-cols-[minmax(0,0.91fr)_minmax(0,1.09fr)]">
        <div className="flex min-w-0 flex-col justify-center px-6 pb-8 pt-11 sm:px-10 sm:pb-10 sm:pt-14 lg:min-h-[495px] lg:py-16 lg:pl-12 lg:pr-5 xl:pl-16">
          <p className="text-xs font-medium uppercase tracking-[0.19em] text-[#B3D0C3] sm:text-sm">
            SOARTECH · INTELLIGENT TECHNOLOGY
          </p>
          <h1 id="cn-hero-title" className="mt-6 text-balance text-[clamp(2rem,3.65vw,3.1rem)] font-semibold leading-[1.22] tracking-tight">
            {hero.title}
          </h1>
          <p className="mt-4 text-[23px] font-medium leading-snug tracking-tight text-[#BBD6CA] sm:text-[30px]">
            {hero.subtitle}
          </p>
          <p className="mt-6 max-w-lg text-[15px] leading-8 text-[#D7E5DE] sm:text-base">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#chip-products"
              className={`group inline-flex min-h-12 items-center gap-3 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0C3028] transition-colors hover:bg-[#DCEBE4] ${FOCUS}`}
            >
              探索产品系列
              <ArrowRightIcon aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
            <Link
              href="#contact"
              className={`inline-flex min-h-12 items-center rounded-md border border-white/35 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 ${FOCUS}`}
            >
              合作咨询
            </Link>
          </div>
        </div>
        <div className="relative aspect-[3/2] min-w-0 overflow-hidden bg-[#0B2520] lg:aspect-auto">
          <Image
            src={hero.image}
            alt={hero.alt}
            fill
            preload
            sizes="(max-width: 1023px) 100vw, (max-width: 1535px) 54vw, 760px"
            className="object-contain object-center"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B2520]/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0B2520]/70 lg:via-transparent" />
        </div>
      </div>
      <div className="grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 bg-[#102E27] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {hero.features.map((feature) => (
          <Link
            key={feature.href}
            href={feature.href}
            className={`group flex items-center justify-between gap-3 px-6 py-4 text-sm font-medium text-[#D8E8E0] transition-colors hover:bg-white/5 hover:text-white sm:py-5 ${FOCUS}`}
          >
            {feature.label}
            <ArrowRightIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-[#A9CAB9] transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function PetProducts() {
  return (
    <section id="chip-products" aria-labelledby="cn-pet-products-title" className={`bg-white ${SECTION}`}>
      <div className={CONTAINER}>
        <SectionHeading
          id="cn-pet-products-title"
          title="宠物芯片产品系列"
          description="涵盖普通识别芯片、温感芯片、玻璃管封装及读取设备，面向动物身份识别与个体管理。"
          action={<TextLink href="/products/chip-series/pet">查看完整产品系列</TextLink>}
        />
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-7">
          {CN_HOME.products.map((product) => (
            <article
              key={product.title}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#DCE5DF] bg-white transition-colors hover:border-[#91B6A7]"
            >
              <ProductCarousel
                images={product.images}
                title={product.title}
                className="aspect-[5/4] lg:aspect-[4/3]"
                sizes="(max-width: 639px) 92vw, (max-width: 1279px) 46vw, 560px"
                variant="embedded"
                scaleImages
              />
              <Link href={product.href} className={`flex flex-1 flex-col gap-3 border-t border-[#E8EDE9] px-5 py-5 sm:px-7 sm:py-6 ${FOCUS}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold leading-snug tracking-tight text-[#0C3028] sm:text-[25px]">{product.title}</h3>
                    <p className="mt-2 text-[13px] text-[#74857A]">{product.en}</p>
                  </div>
                  <ArrowUpRightIcon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#557D6C] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </div>
                <p className="text-sm leading-7 text-[#64736B] sm:text-[15px]">{product.desc}</p>
                <span className="mt-auto pt-2 text-sm font-semibold text-[#0C3028]">了解产品</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Manufacturing() {
  const { manufacturing } = CN_HOME;
  return (
    <section aria-labelledby="cn-manufacturing-title" className="rounded-2xl bg-[#F2F6F3]">
      <div className={`${CONTAINER} ${SECTION}`}>
        <SectionHeading
          id="cn-manufacturing-title"
          title={manufacturing.title}
          description={manufacturing.description}
          action={<TextLink href="/about">了解研发与制造</TextLink>}
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:gap-7">
          {manufacturing.equipment.map((item) => (
            <article key={item.src} className="overflow-hidden rounded-xl border border-[#DCE5DF] bg-white">
              <div className="relative aspect-[4/3]">
                <Image src={item.src} alt={item.alt} fill sizes="(max-width: 639px) 90vw, 48vw" className="object-contain p-2 sm:p-3" />
              </div>
              <div className="border-t border-[#E8EDE9] p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-[#0C3028] sm:text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#64736B]">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type CompactProduct = {
  title: string;
  en: string;
  image: string;
  alt: string;
  href: string;
  description: string;
};

function CompactProductCard({ product, compact = false }: { product: CompactProduct; compact?: boolean }) {
  return (
    <Link
      href={product.href}
      className={`group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#DCE5DF] bg-white transition-colors hover:border-[#91B6A7] ${FOCUS}`}
    >
      <div className={`relative overflow-hidden bg-white ${compact ? 'aspect-[5/3]' : 'aspect-[4/3]'}`}>
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 639px) 90vw, (max-width: 1023px) 33vw, 390px"
          className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.025] sm:p-3 motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 border-t border-[#E8EDE9] p-4 sm:p-5">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-snug text-[#0C3028] sm:text-xl">{product.title}</h3>
          <p className="mt-2 text-[12px] leading-5 text-[#74857A]">{product.en}</p>
          <p className="mt-3 text-sm leading-7 text-[#64736B]">{product.description}</p>
        </div>
        <ArrowUpRightIcon aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#557D6C] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
      </div>
    </Link>
  );
}

function IndustryProducts() {
  return (
    <section aria-labelledby="cn-industries-title" className={SECTION}>
      <div className={CONTAINER}>
        <SectionHeading id="cn-industries-title" title="RFID 行业应用" description="将识别技术延伸至汽车电子、半导体晶圆管理及畜牧业场景。" />
        <div className="mt-8 grid gap-5 sm:grid-cols-3 lg:gap-7">
          {CN_HOME.industries.map((product) => <CompactProductCard key={product.href} product={product} />)}
        </div>
      </div>
    </section>
  );
}

function OxygenProducts() {
  return (
    <section id="oxy-products" aria-labelledby="cn-oxygen-title" className="rounded-2xl bg-[#F2F6F3]">
      <div className={`${CONTAINER} py-12 sm:py-14`}>
        <SectionHeading id="cn-oxygen-title" title="专业氧舱设备" description="面向动物专业护理、家庭宠物照护及人体健康管理的设备选择。" />
        <div className="mt-7 grid gap-4 sm:grid-cols-3 lg:gap-6">
          {CN_HOME.oxygen.map((product) => <CompactProductCard key={product.href} product={product} compact />)}
        </div>
      </div>
    </section>
  );
}

export default function ChinaHomePage() {
  return (
    <div className="w-full bg-white font-sans text-[#33443D]">
      <Hero />
      <PetProducts />
      <Manufacturing />
      <IndustryProducts />
      <OxygenProducts />
      <section aria-labelledby="cn-about-title" className={SECTION}>
        <div className={CONTAINER}>
          <SectionHeading
            id="cn-about-title"
            title={CN_HOME.company.title}
            description={CN_HOME.company.description}
            action={<TextLink href="/about">认识硕电</TextLink>}
          />
        </div>
      </section>
      <section id="contact" className="bg-white">
        <ContactSection />
      </section>
    </div>
  );
}
