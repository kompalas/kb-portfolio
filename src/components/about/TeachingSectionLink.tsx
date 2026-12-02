import type { Locale } from "@/resources/i18n";
import { Icon } from "@once-ui-system/core";

export function TeachingSectionLink({ locale }: { locale: Locale }) {
  const label =
    locale === "el" ? "Μετάβαση στη διδασκαλία και επίβλεψη" : "View teaching and supervision";

  return (
    <a
      href={`/about#${encodeURIComponent("Teaching & Supervision")}`}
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
