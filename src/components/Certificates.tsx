
'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  MagnifyingGlassPlusIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

type Certificate = {
  src: string;
  alt: string;
};

export default function Certificates({
  certs,
}: {
  certs: Certificate[];
}) {
  const [activeCert, setActiveCert] =
    useState<Certificate | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function closeCertificate() {
    dialogRef.current?.close();
    setActiveCert(null);
  }

  useEffect(() => {
    if (!activeCert) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [activeCert]);

  return (
    <>
      <section className="bg-white py-16 font-sans sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">

          {/* ==========================================
              SECTION HEADING
          ========================================== */}

          <div className="max-w-3xl">

            <div className="flex items-center gap-3">

              <span
                aria-hidden="true"
                className="h-px w-7 shrink-0 bg-[#557D6C]"
              />

              <p
                className="
                  text-[11px] font-semibold uppercase
                  tracking-[0.2em] text-[#557D6C]
                  sm:text-xs
                "
              >
                06 / Quality &amp; Certification
              </p>

            </div>

            <h2
              className="
                mt-5 text-[30px] font-semibold
                leading-[1.4] tracking-tight
                text-[#0C3028]
                sm:text-[36px] lg:text-[40px]
              "
            >
              品質認證與檢測
            </h2>

            <p
              className="
                mt-5 text-base leading-[1.95]
                text-[#64736B] sm:text-[17px]
              "
            >
              以產品安全、品質檢測與法規透明，
              建立值得信賴的使用體驗。
            </p>

          </div>

          {/* ==========================================
              CERTIFICATES GRID
          ========================================== */}

          <div
            className="
              mt-10 grid grid-cols-1
              items-stretch gap-6
              sm:grid-cols-2
              lg:mt-12 lg:grid-cols-3 lg:gap-8
            "
          >
            {certs.map((cert, index) => (
              <button
                key={cert.src}
                type="button"
                aria-label={`放大檢視：${cert.alt}`}
                aria-haspopup="dialog"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActiveCert(cert);
                }}
                className="
                  group flex min-w-0 cursor-pointer
                  flex-col overflow-hidden rounded-md
                  border border-[#DCE5DF]
                  bg-white text-left
                  transition-all duration-300
                  hover:border-[#91B6A7]
                  hover:shadow-[0_8px_30px_rgba(12,48,40,0.06)]
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#557D6C]
                "
              >

                {/* Certificate Image */}

                <div className="relative w-full bg-[#F5F7F5] p-5 sm:p-6">

                  <div className="relative aspect-[3/4] w-full">

                    <Image
                      src={cert.src}
                      alt={cert.alt}
                      fill
                      quality={90}
                      sizes="
                        (max-width: 639px) 100vw,
                        (max-width: 1023px) 50vw,
                        33vw
                      "
                      className="
                        object-contain object-center
                        transition-transform duration-300
                        group-hover:scale-[1.025]
                        motion-reduce:transform-none
                        motion-reduce:transition-none
                      "
                    />

                  </div>

                </div>

                {/* Certificate Card Footer */}

                <div
                  className="
                    flex w-full items-center
                    justify-between gap-4
                    border-t border-[#E1E8E3]
                    px-5 py-5 sm:px-6
                  "
                >

                  <div className="min-w-0">

                    <p
                      className="
                        text-[11px] font-medium uppercase
                        tracking-[0.13em] text-[#557D6C]
                      "
                    >
                      Certificate / {String(index + 1).padStart(2, '0')}
                    </p>

                    <p
                      className="
                        mt-2 text-[14px]
                        font-medium text-[#0C3028]
                      "
                    >
                      {cert.alt}
                    </p>

                  </div>

                  {/* Magnifying Icon */}

                  <span
                    className="
                      flex h-9 w-9 shrink-0
                      items-center justify-center
                      rounded-full border border-[#DCE5DF]
                      bg-[#F5F8F6]
                      text-[#557D6C]
                      transition-colors duration-200
                      group-hover:border-[#0C3028]
                      group-hover:bg-[#0C3028]
                      group-hover:text-white
                    "
                  >
                    <MagnifyingGlassPlusIcon
                      aria-hidden="true"
                      className="h-5 w-5"
                    />
                  </span>

                </div>

              </button>
            ))}
          </div>

          {/* Viewing Hint */}

          <div className="mt-6 flex items-center gap-2 text-[13px] text-[#64736B]">

            <MagnifyingGlassPlusIcon
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            />

            <p>點擊圖片即可放大檢視認證文件。</p>

          </div>

        </div>
      </section>

      {/* ==========================================
          CERTIFICATE PREVIEW MODAL
      ========================================== */}

      <dialog
        ref={dialogRef}
        aria-labelledby="certificate-modal-title"
        onCancel={(event) => {
          event.preventDefault();
          closeCertificate();
        }}
        onClose={() => {
          setActiveCert(null);
          triggerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeCertificate();
          }
        }}
        className="
          fixed inset-0 m-auto
          w-[calc(100%_-_32px)]
          max-w-[900px]
          max-h-[94dvh]
          overflow-y-auto
          rounded-lg border-0
          bg-white p-0
          font-sans text-[#0C3028]
          shadow-2xl
          backdrop:bg-black/75
          backdrop:backdrop-blur-sm
        "
      >

        {activeCert && (
          <div className="w-full">

            {/* Modal Header */}

            <div
              className="
                flex items-center justify-between
                gap-5 border-b border-[#E1E8E3]
                px-5 py-4 sm:px-7
              "
            >

              <div className="min-w-0">

                <p
                  className="
                    text-[11px] font-medium uppercase
                    tracking-[0.15em] text-[#557D6C]
                  "
                >
                  Quality &amp; Certification
                </p>

                <h3
                  id="certificate-modal-title"
                  className="
                    mt-2 text-base font-semibold
                    leading-relaxed sm:text-lg
                  "
                >
                  {activeCert.alt}
                </h3>

              </div>

              {/* Close Button */}

              <button
                type="button"
                autoFocus
                onClick={closeCertificate}
                aria-label="關閉認證文件"
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-full bg-[#F1F5F2]
                  text-[#0C3028]
                  transition-colors
                  hover:bg-[#DCE5DF]
                "
              >
                <XMarkIcon
                  aria-hidden="true"
                  className="h-5 w-5"
                />
              </button>

            </div>

            {/* Enlarged Certificate */}

            <div className="bg-[#F5F7F5] p-4 sm:p-8">

              <div className="relative h-[65dvh] w-full sm:h-[75dvh]">

                <Image
                  src={activeCert.src}
                  alt={activeCert.alt}
                  fill
                  quality={100}
                  sizes="(max-width: 900px) 100vw, 850px"
                  className="object-contain object-center"
                />

              </div>

            </div>

          </div>
        )}

      </dialog>
    </>
  );
}
