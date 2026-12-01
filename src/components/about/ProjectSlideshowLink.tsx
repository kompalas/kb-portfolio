import { Icon } from "@once-ui-system/core";
import type { Locale } from "@/resources/i18n";

export function ProjectSlideshowLink({
  id,
  name,
  locale,
}: {
  id: string;
  name: string;
  locale: Locale;
}) {
  const label = locale === "el" ? `Προβολή slideshow ${name}` : `View ${name} slideshow`;

  return (
    <a
      href={`/projects/view/${id}`}
      aria-label={label}
      title={label}
      style={{
        display: "inline-flex",
        width: "1.25rem",
        height: "1.25rem",
        alignItems: "center",
        justifyContent: "center",
        marginInline: "0.2rem",
        verticalAlign: "middle",
        color: "var(--neutral-on-background-weak)",
      }}
    >
      <Icon name="arrowUpRightFromSquare" size="s" />
    </a>
  );
}