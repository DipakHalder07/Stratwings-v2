import { SERVICES } from "@data/services";
import { SkeletonBlock, SkeletonSurface, SkeletonText } from "@/components/shared/Skeleton";

function FieldSkeleton({ label, inputClass = "h-[45px]" }: { label: number; inputClass?: string }) {
  return (
    <div>
      <SkeletonText chars={label} className="text-[15px]" />
      <div className={`mt-1.5 flex items-center border-b border-black/30 ${inputClass}`}>
        <SkeletonBlock className="h-2.5 w-2/5" />
      </div>
    </div>
  );
}

/** Loading state of `ContactForm`, field for field. */
export function ContactFormSkeleton() {
  return (
    <SkeletonSurface className="space-y-8">
      <div className="space-y-7">
        <FieldSkeleton label={11} />
        <FieldSkeleton label={34} />
        <div className="grid gap-7 sm:grid-cols-2">
          <FieldSkeleton label={12} />
          <FieldSkeleton label={24} />
        </div>
        <div className="pt-2">
          <SkeletonText chars={34} className="text-[15px]" />
          <div className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <div key={service.slug} className="flex items-center gap-3">
                <SkeletonBlock className="h-[18px] w-[18px] shrink-0 rounded-[5px]" />
                <SkeletonText chars={service.title.length} className="text-[15px] leading-snug" />
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-7 sm:grid-cols-2">
          <FieldSkeleton label={10} inputClass="h-11" />
          <FieldSkeleton label={20} inputClass="h-11" />
        </div>
        <FieldSkeleton label={34} inputClass="h-[100px]" />
      </div>
      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
        <SkeletonBlock className="h-12 w-full rounded-tl-[20px] rounded-tr-[5px] rounded-br-[20px] rounded-bl-[5px] sm:w-40" />
        <SkeletonText chars={48} className="text-xs" />
      </div>
    </SkeletonSurface>
  );
}
