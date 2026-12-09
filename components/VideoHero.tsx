"use client";
import Link from "next/link";

import LoopingVideo from "@/components/LoopingVideo";

type Props = {
  mp4Src: string;
  webmSrc?: string;
  poster?: string;
  headline: string;
};

export default function VideoHero({
  mp4Src,
  webmSrc,
  poster,
  headline,
}: Props) {
  return (
    <section className="relative w-full">
      <div className="absolute inset-0 z-20 bg-slate-950/55 sm:z-10 sm:bg-transparent sm:bg-gradient-to-r sm:from-slate-950/78 sm:via-slate-950/45 sm:to-slate-950/25" />
      <LoopingVideo
        className="h-[52svh] min-h-[300px] w-full object-cover sm:h-[58svh] sm:min-h-[460px] md:h-[72vh]"
        poster={poster}
        mp4Src={mp4Src}
        webmSrc={webmSrc}
        priority
      />

      <div className="absolute inset-0 z-30 flex items-center">
        <div className="mx-auto w-full max-w-6xl px-4">
          <div className="max-w-3xl">
            <h1 className="text-balance text-3xl font-semibold text-white drop-shadow sm:text-4xl md:text-6xl">
              {headline}
            </h1>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-8">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white shadow-sm hover:bg-teal-800"
              >
                Request a Quote
              </Link>
              <Link
                href="/services"
                className="hidden items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-3 font-semibold text-white backdrop-blur hover:bg-white/16 sm:inline-flex"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
