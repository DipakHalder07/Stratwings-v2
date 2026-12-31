import Link from "next/link";
import { getLatestNutshellEdition } from "@data/nutshell";
import { Button } from "@/components/ui/button";
import { ElongatedArrow } from "@/components/ui/ElongatedArrow";
import { EditorialBanner } from "@/components/shared/EditorialBanner";

export function MonthlySpotlightSection() {
  const latestEdition = getLatestNutshellEdition();

  return (
    <section className="relative z-[1] bg-white py-16 md:py-24">
      <div className="container-editorial">
        <h2 data-gsap-split className="type-display-2 text-ink">
          Fresh case studies
        </h2>

        {/* Latest Wings of the Month edition */}
        <article className="mt-10 grid items-center gap-8 md:mt-14 lg:grid-cols-2 lg:gap-10 xl:gap-14">
          <Link
            href={`/wings-of-the-month/${latestEdition.slug}`}
            data-cursor-text="Read Edition"
            aria-label={`Read ${latestEdition.title}`}
            data-gsap-clip
            className="block lg:order-last"
          >
            <EditorialBanner
              heading={latestEdition.displayMonth.split(" ")[0]}
              label="Wings of the Month"
              accentHex={latestEdition.banner.accentHex}
              photo={latestEdition.banner.photo}
              className="rounded-2xl lg:rounded-[20px]"
            />
          </Link>

          <div data-gsap-children className="flex flex-col items-start">
            <h3 className="font-display text-[28px] font-medium leading-[1.12] tracking-[-0.03em] text-ink sm:text-[34px] xl:text-[38px]">
              <Link
                href={`/wings-of-the-month/${latestEdition.slug}`}
                data-cursor-text="Read Edition"
              >
                Wings of the Month
                <span className="block">{latestEdition.editionLabel}</span>
              </Link>
            </h3>

            <p className="mt-4 max-w-lg text-[15px] leading-[1.6] text-[#444444]">
              {latestEdition.excerpt}
            </p>

            <div className="mt-7">
              <Button asChild variant="primary" size="lg">
                <Link href={`/wings-of-the-month/${latestEdition.slug}`}>
                  <span>See the case studies</span>
                  <ElongatedArrow />
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
