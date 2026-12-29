import Link from 'next/link';

import { ArrowRightIcon } from '@heroicons/react/24/outline';

import { RESOURCE_AVAILABILITY } from '@/data/regional/resources';
import { VIDEOS } from '@/data/regional/resources/videos';

import VideoCollection from '@/components/resources/VideoCollection';

export default function FeaturedVideos() {
  if (!RESOURCE_AVAILABILITY.videos) return null;

  const featured = VIDEOS.filter((video) => video.featured);

  return (
    <section className="bg-[#F5F7F5] py-12 font-sans sm:py-16">

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">

        <div className="
          flex flex-col justify-between gap-5
          md:flex-row md:items-end
        ">

          <div>

            <h2 className="
              text-3xl font-semibold tracking-tight
              text-[#0C3028] md:text-4xl
            ">
              氧艙科普影音精選
            </h2>

            <p className="mt-4 text-base leading-7 text-[#64736B]">
              認識氧氣科學與相關產品知識。
            </p>

          </div>

          <Link
            href="/resources/videos"
            className="
              inline-flex self-start items-center gap-3
              text-sm font-semibold text-[#0C3028]
              hover:text-[#557D6C]
            "
          >
            查看所有影片

            <ArrowRightIcon
              className="h-4 w-4"
              aria-hidden="true"
            />
          </Link>

        </div>

        <div className="mt-7">
          <VideoCollection items={featured} />
        </div>

        <p className="mt-5 text-xs leading-6 text-[#64736B]">
          影片僅供一般科普參考，不構成醫療建議或產品療效保證。
        </p>

      </div>

    </section>
  );
}
