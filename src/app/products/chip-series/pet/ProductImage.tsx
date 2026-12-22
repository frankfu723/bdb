
import Image from 'next/image';

type ProductImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

export default function ProductImage({
  src,
  alt,
  sizes = '100vw',
  className = '',
  priority = false,
}: ProductImageProps) {
  return (
    <div
      className={`
        relative w-full overflow-hidden
        rounded-[24px] bg-[#F6F8F6]
        ${className}
      `}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        quality={90}
        className="object-contain p-2 sm:p-3"
      />
    </div>
  );
}
