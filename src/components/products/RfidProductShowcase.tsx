import Image from 'next/image';
import type { ReactNode } from 'react';
import type { RfidCard, RfidPhoto } from '@/data/regional/products/cn-rfid';

const CONTAINER = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';

export function RfidSection({
  children,
  id,
  className = '',
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-28 py-10 sm:py-14 ${className}`}>
      <div className={CONTAINER}>{children}</div>
    </section>
  );
}

export function RfidPageHeading({
  title,
  subtitle,
  description,
}: {
  title: string;
  subtitle: string;
  description: string;
}) {
  return (
    <header className="max-w-3xl">
      <p className="text-sm font-medium tracking-wide text-[#557D6C]">
        {subtitle}
      </p>
      <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#0C3028] sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      <p className="mt-5 text-base leading-8 text-[#64736B] sm:text-lg">
        {description}
      </p>
    </header>
  );
}

export function RfidSectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-7 max-w-3xl sm:mb-9">
      <h2 className="text-2xl font-semibold leading-snug text-[#0C3028] sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-7 text-[#64736B]">{description}</p>
      )}
    </div>
  );
}

export function RfidProductPhoto({
  photo,
  sizes = '(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 380px',
  preload = false,
  className = '',
}: {
  photo: RfidPhoto;
  sizes?: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative aspect-square min-w-0 overflow-hidden bg-[#EFF2F4] ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-contain"
      />
    </div>
  );
}

export function RfidCardGrid({
  items,
  columns = 'three',
}: {
  items: readonly RfidCard[];
  columns?: 'two' | 'three' | 'four';
}) {
  const gridClass = {
    two: 'sm:grid-cols-2',
    three: 'sm:grid-cols-2 lg:grid-cols-3',
    four: 'sm:grid-cols-2 lg:grid-cols-4',
  }[columns];

  const sizes = {
    two: '(max-width: 639px) 90vw, (max-width: 1279px) 44vw, 600px',
    three: '(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 380px',
    four: '(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 280px',
  }[columns];

  return (
    <div className={`grid grid-cols-1 items-stretch gap-5 sm:gap-6 ${gridClass}`}>
      {items.map((item) => (
        <article
          key={item.src}
          className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#DCE5DF] bg-white"
        >
          <RfidProductPhoto photo={item} sizes={sizes} />
          <div className="flex flex-1 flex-col border-t border-[#E8EDE9] p-5 sm:p-6">
            <h3 className="text-lg font-semibold leading-snug text-[#0C3028]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#64736B]">
              {item.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
