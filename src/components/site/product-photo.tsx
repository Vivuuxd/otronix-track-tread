import { cn } from "@/lib/utils";

type ProductPhotoProps = {
  src: string;
  alt: string;
  /** The first photo a visitor sees on a page loads eagerly. */
  priority?: boolean;
  className?: string;
};

/** A product photograph on the light studio tile the photos were shot against. */
export function ProductPhoto({ src, alt, priority = false, className }: ProductPhotoProps) {
  return (
    <div className={cn("overflow-hidden bg-photo", className)}>
      <img
        src={src}
        alt={alt}
        width={900}
        height={900}
        loading={priority ? "eager" : "lazy"}
        {...(priority ? { fetchPriority: "high" as const } : {})}
        className="size-full object-contain mix-blend-multiply"
      />
    </div>
  );
}
