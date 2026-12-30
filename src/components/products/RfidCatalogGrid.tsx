import Image from 'next/image';
import type { RfidCatalogProduct } from '@/data/regional/products/cn-rfid-catalog';

export function RfidCatalogPhoto({
  product,
  sizes,
}: {
  product: RfidCatalogProduct;
  sizes: string;
}) {
  return (
    <div className="relative aspect-[3/2] min-w-0 overflow-hidden bg-[#EFF2F4]">
      <Image
        src={product.src}
        alt={product.alt}
        fill
        sizes={sizes}
        className="object-contain"
      />
    </div>
  );
}

function CatalogSpecs({ product }: { product: RfidCatalogProduct }) {
  if (!product.specs?.length) return null;
  return (
    <dl className="mt-5 divide-y divide-[#E8EDE9] border-t border-[#E8EDE9]">
      {product.specs.map(({ label, value }) => (
        <div key={label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-x-3 py-2.5 text-sm leading-6">
          <dt className="text-[#64736B]">{label}</dt>
          <dd className="min-w-0 break-words font-medium text-[#0C3028]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function RfidCatalogGrid({ products }: { products: readonly RfidCatalogProduct[] }) {
  const columns = products.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <div className={`grid grid-cols-1 items-stretch gap-5 sm:gap-6 ${columns}`}>
      {products.map((product) => (
        <article key={product.src} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#DCE5DF] bg-white">
          <RfidCatalogPhoto product={product} sizes={products.length === 2 ? '(max-width: 639px) 90vw, 44vw' : '(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 380px'} />
          <div className="flex flex-1 flex-col border-t border-[#E8EDE9] p-5 sm:p-6">
            <h3 className="text-lg font-semibold leading-snug text-[#0C3028] sm:text-xl">{product.title}</h3>
            <p className="mt-1 text-xs leading-5 text-[#74857A]">{product.en}</p>
            <p className="mt-3 text-sm leading-7 text-[#64736B]">{product.description}</p>
            <CatalogSpecs product={product} />
          </div>
        </article>
      ))}
    </div>
  );
}

export function RfidCatalogFeature({ product }: { product: RfidCatalogProduct }) {
  return (
    <article className="grid min-w-0 items-center gap-7 lg:grid-cols-2 lg:gap-12">
      <div className="overflow-hidden rounded-xl border border-[#DCE5DF]">
        <RfidCatalogPhoto product={product} sizes="(max-width: 1023px) 90vw, 44vw" />
      </div>
      <div className="min-w-0">
        <h3 className="text-xl font-semibold leading-snug text-[#0C3028] sm:text-2xl">{product.title}</h3>
        <p className="mt-2 text-sm leading-5 text-[#74857A]">{product.en}</p>
        <p className="mt-4 text-base leading-8 text-[#64736B]">{product.description}</p>
        <CatalogSpecs product={product} />
      </div>
    </article>
  );
}
