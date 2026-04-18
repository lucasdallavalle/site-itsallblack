import Image from "next/image";
import { brand } from "@/lib/itsallblack";
import BrandMark from "@/components/itsallblack/BrandMark";
import Reveal from "@/components/itsallblack/Reveal";

export default function ItsAllBlackHero() {
  return (
    <section className="container-shell pt-4 lg:pt-6 overflow-x-hidden">
      <div className="overflow-hidden overflow-x-hidden rounded-[30px] border border-white/8 bg-black shadow-[0_34px_90px_rgba(0,0,0,0.42)] lg:grid lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="poster-frame min-h-[86svh] bg-black lg:min-h-full overflow-hidden">
          <div className="flex flex-col gap-4 p-5 sm:p-6 lg:hidden min-w-0">
            <Reveal>
              <div className="flex flex-wrap items-start justify-between gap-4 min-w-0">
                <BrandMark compact />
                <p className="w-full min-w-0 text-right text-[0.68rem] uppercase tracking-[0.22em] text-white/72 sm:max-w-[10rem]">
                  {brand.location}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="w-full min-w-0 rounded-[26px] border border-white/10 bg-white/4 p-5 overflow-hidden">
                <p className="section-kicker text-white/52">Identity</p>
                <h1 className="mt-3 w-full min-w-0 break-words font-display text-[clamp(2rem,7vw,3.4rem)] leading-[1.08] text-white">
                  Estudo para gente que não nasceu para caber em método comum.
                </h1>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="surface-card w-full min-w-0 rounded-[24px] p-5 overflow-hidden">
                <p className="section-kicker text-black/46">Manifesto</p>
                <p className="mt-3 w-full min-w-0 break-words text-[1rem] leading-[1.7] text-black/78">
                  {brand.tagline} A escola entra como linguagem visual e sistema
                  real de evolução.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="ink-card w-full min-w-0 rounded-[24px] p-5 overflow-hidden">
                <p className="section-kicker text-white/50">18+</p>
                <p className="mt-3 w-full min-w-0 break-words text-[1rem] leading-[1.7] text-white/82">
                  Aulas para adultos, conteúdos sem infantilização e atmosfera
                  que parece studio, não franquia.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="marquee-mask w-full overflow-hidden rounded-full border border-white/10 bg-white/4 px-4 py-3">
                <div className="marquee-run flex w-[200%] items-center gap-8 whitespace-nowrap text-[0.66rem] uppercase tracking-[0.26em] text-white/52">
                  <span>
                    black / white / adult / reason / style / language /
                  </span>
                  <span>
                    black / white / adult / reason / style / language /
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative hidden h-full lg:block">
            <Image
              src="/itsallblack/hero-frances.jpg"
              alt="Campanha de Francês Online da Its All Black"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 54vw"
              className="pan-slow object-cover object-center"
            />
          </div>
        </div>

        <div className="hidden flex-col justify-between gap-6 p-6 lg:flex lg:p-8 xl:p-10">
          <Reveal>
            <div className="flex items-start justify-between gap-4">
              <BrandMark />
              <p className="max-w-[11rem] text-right text-[0.72rem] uppercase tracking-[0.24em] text-white/68">
                {brand.location}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.06}>
              <div className="rounded-[26px] border border-white/10 bg-white/4 p-5">
                <p className="section-kicker text-white/52">Identity</p>
                <h1 className="mt-3 max-w-[16ch] font-display text-[clamp(3.1rem,4.6vw,5.8rem)] leading-[0.84] text-white text-balance">
                  Estudo para gente que não nasceu para caber em método comum.
                </h1>
              </div>
            </Reveal>

            <div className="grid gap-4 xl:grid-cols-[1.08fr_0.92fr]">
              <Reveal delay={0.12}>
                <div className="surface-card rounded-[24px] p-5">
                  <p className="section-kicker text-black/46">Manifesto</p>
                  <p className="mt-3 text-[1rem] leading-[1.7] text-black/78">
                    {brand.tagline} A escola entra como linguagem visual e
                    sistema real de evolução.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="ink-card rounded-[24px] p-5">
                  <p className="section-kicker text-white/50">18+</p>
                  <p className="mt-3 text-[1rem] leading-[1.7] text-white/82">
                    Aulas para adultos, conteúdos sem infantilização e atmosfera
                    que parece studio, não franquia.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.24}>
            <div className="marquee-mask overflow-hidden rounded-full border border-white/10 bg-white/4 px-4 py-3">
              <div className="marquee-run flex w-[200%] items-center gap-8 whitespace-nowrap text-[0.66rem] uppercase tracking-[0.26em] text-white/52">
                <span>black / white / adult / reason / style / language /</span>
                <span>black / white / adult / reason / style / language /</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
