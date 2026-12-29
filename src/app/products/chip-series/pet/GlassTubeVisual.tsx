import ProductCarousel from '@/components/ProductCarousel';
import { PhotoIcon } from '@heroicons/react/24/outline';

type GlassTubeVisualProps = {
  images: string[];
  title: string;
  labels?: string[];
  className?: string;
  priority?: boolean;
};

export default function GlassTubeVisual({
  images,
  title,
  labels,
  className = 'aspect-[5/4] sm:aspect-[6/4]',
  priority = false,
}: GlassTubeVisualProps) {
  if (images.length > 0) {
    return (
      <ProductCarousel
        images={images}
        title={title}
        labels={labels}
        sizes="(max-width: 1024px) 100vw, 60vw"
        className={className}
        priority={priority}
      />
    );
  }

  return (
    <div
      className={`
        relative flex w-full
        flex-col items-center justify-center
        overflow-hidden rounded-2xl
        border border-[#E1E8E3]
        bg-[#F6F8F6] p-8
        ${className}
      `}
    >
      <PhotoIcon
        aria-hidden="true"
        className="
          h-10 w-10
          text-[#91B6A7]
          sm:h-12 sm:w-12
        "
      />

      <p className="mt-4 text-sm font-medium text-[#64736B]">
        产品图片待更新
      </p>
    </div>
  );
}