import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleAs?: "h2" | "h3";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleAs: Tag = "h2",
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-[680px]",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className={cn("eyebrow mb-4", light && "eyebrow-light")}>{eyebrow}</p>
      <Tag
        className={cn(
          "heading-2",
          light ? "text-lavender" : "text-ink",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={cn(
            "body-3 mt-4",
            light ? "text-lavender/80" : "text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
