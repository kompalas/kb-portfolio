import { Button, Column, Heading, Icon, Row, Tag, Text } from "@once-ui-system/core";
import { news } from "@/resources/news";
import styles from "./HomeNews.module.scss";
import { siteText, type Locale } from "@/resources/i18n";

type NewsTimelineProps = {
  previewCount?: number;
  locale?: Locale;
};

const greekCareerItems: Record<string, { title: string; text: string }> = {
  "Started as Scientific Advisor at the Hellenic Center for Defence Innovation (HCDI/ELKAK), Athens": {
    title: "Ανάληψη καθηκόντων Επιστημονικού Συμβούλου στο ΕΛΚΑΚ, Αθήνα",
    text: "Έναρξη υπηρεσίας στο τμήμα Πληροφορικής του ΕΛΚΑΚ.",
  },
  "Completed my post-doc at the Computer Engineering & Informatics Department (CEID), University of Patras": {
    title: "Ολοκλήρωση μεταδιδακτορικής έρευνας στο Τμήμα Μηχανικών Η/Υ & Πληροφορικής (CEID), Πανεπιστήμιο Πατρών",
    text: "Ευχαριστώ τους συναδέλφους και τους φοιτητές στο Πανεπιστήμιο Πατρών για τη συνεργασία.",
  },
  "Started as a post-doctoral researcher at the Computer Engineering & Informatics Department (CEID), University of Patras": {
    title: "Έναρξη μεταδιδακτορικής έρευνας στο Τμήμα Μηχανικών Η/Υ & Πληροφορικής (CEID), Πανεπιστήμιο Πατρών",
    text: "Ανάληψη ηγετικού ρόλου στο έργο AutoPNN.",
  },
  "Completed my PhD at KIT-CES jointly with the Physics Department, AUTH": {
    title: "Ολοκλήρωση διδακτορικού στο KIT-CES σε συνεργασία με το Τμήμα Φυσικής του AUTH",
    text: "Ευχαριστώ τους συναδέλφους και συνεργάτες στο KIT-CES για την υποστήριξη και τη συνεργασία.",
  },
  "Started doctoral research at the Chair for Embedded Systems (CES), Informatics Department, Karlsruhe Institute of Technology (KIT)": {
    title: "Έναρξη διδακτορικής έρευνας στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT)",
    text: "Έναρξη στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT), ένα έτος μετά την έναρξη του διδακτορικού στο Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH).",
  },
  "Started my PhD at the Physics Department, Aristotle University of Thessaloniki (AUTH)": {
    title: "Έναρξη διδακτορικού στο Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH)",
    text: "Έναρξη διδακτορικών σπουδών στην Πληροφορική/Μηχανική Η.Υ., με κοινή σύνδεση με την Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT).",
  },
  "Officially joined the Chair for Embedded Systems (CES), Informatics Department, Karlsruhe Institute of Technology (KIT) as a doctoral candidate & research associate": {
    title: "Επίσημη ένταξη στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT) ως υποψήφιος διδάκτορας και ερευνητικός συνεργάτης",
    text: "Ένταξη στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT) για συνέχιση του διδακτορικού σε συνεργασία με το Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH).",
  },
};

const greekTeachingItems: Record<string, { title: string; text: string }> = {
  'Supervised Master\'s thesis "Slimmable Neural Networks" completed at KIT-CES': {
    title: 'Ολοκλήρωση επίβλεψης μεταπτυχιακής εργασίας "Slimmable Neural Networks" στο KIT-CES',
    text: "Ολοκλήρωση της επίβλεψης στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT).",
  },
};

const greekPaperItems: Record<string, { title: string; text: string }> = {
  '"Co-Designing TinyML Accelerators on FPGAs via Approximate Matrix Decomposition" published at ASP-DAC 2027': {
    title: '"Co-Designing TinyML Accelerators on FPGAs via Approximate Matrix Decomposition" δημοσιεύτηκε στο ASP-DAC 2027',
    text: "Δημοσίευση στα πρακτικά του 32ου Συνεδρίου Σχεδιασμού Αυτοματισμού Ασίας και Νότιου Ειρηνικού (ASP-DAC).",
  },
};

const greekTalkItems: Record<string, { title: string; text: string }> = {
  '"Diverse DNN Compression for Edge AI Accelerators" presented at Smart-Plant IEEE Seasonal School': {
    title: "Προσκεκλημένη ομιλία: Diverse DNN Compression for Edge AI Accelerators στο Smart-Plant IEEE Seasonal School",
    text: "Προσκεκλημένη ομιλία στη Θεσσαλονίκη, Ελλάδα.",
  },
  '"Differentiable Slimming for Memory-Efficient Transformers" presented at Embedded Systems Week (ESWeek)': {
    title: "Differentiable Slimming for Memory-Efficient Transformers στο Embedded Systems Week (ESWeek)",
    text: "Ομιλία σε συνέδριο στο Αμβούργο, Γερμανία.",
  },
  '"Approximate Decision Trees for ML Classification on Tiny Printed Circuits" presented at the 23rd ISQED': {
    title: "Approximate Decision Trees for ML Classification on Tiny Printed Circuits στο 23ο ISQED",
    text: "Ομιλία σε συνέδριο στο Σαν Φρανσίσκο, ΗΠΑ (διαδικτυακά).",
  },
  '"Fatigue Detection Using Deep Long Short-Term Memory Autoencoders" presented at MOCAST 2021': {
    title: "Fatigue Detection Using Deep Long Short-Term Memory Autoencoders στο MOCAST 2021",
    text: "Ομιλία σε συνέδριο στη Θεσσαλονίκη, Ελλάδα.",
  },
  'Presented "Holistic Bespoke Approximation for Printed ML Classifiers" at IEEE European Test Symposium': {
    title: "Παρουσίαση του Holistic Bespoke Approximation for Printed ML Classifiers στο IEEE European Test Symposium",
    text: "Συμμετοχή στο ETS στο Ταλίν της Εσθονίας ως συγγραφέας της εργασίας.",
  },
  '"ECG Analysis and Heartbeat Classification Based on Shallow Neural Networks" presented at MOCAST 2019': {
    title: "ECG Analysis and Heartbeat Classification Based on Shallow Neural Networks στο MOCAST 2019",
    text: "Ομιλία σε συνέδριο στη Θεσσαλονίκη, Ελλάδα.",
  },
  '"Implementation of Shallow NNs for ECG Analysis and Heartbeat Classification" presented at the 2nd Conference for Undergraduate Research in Physics (SPEF)': {
    title: "Προσκεκλημένη ομιλία: Implementation of Shallow NNs for ECG Analysis and Heartbeat Classification στο 2nd Conference for Undergraduate Research in Physics (SPEF)",
    text: "Προσκεκλημένη ομιλία στη Θεσσαλονίκη, Ελλάδα.",
  },
};

function localizedItem(item: (typeof news)[number], locale: Locale) {
  if (locale !== "el") return item;
  if (item.tag === "Career") return greekCareerItems[item.title] ?? item;
  if (item.tag === "Talk") return greekTalkItems[item.title] ?? item;
  if (item.tag === "Teaching") return { ...item, ...greekTeachingItems[item.title] };
  if (item.tag === "Paper" && greekPaperItems[item.title]) {
    return { ...item, ...greekPaperItems[item.title] };
  }

  const title = item.title
    .replace("Invited paper at ", "Προσκεκλημένη εργασία στο ")
    .replace(" published at ", " δημοσιεύτηκε στο ")
    .replace(" published in ", " δημοσιεύτηκε στο ")
    .replace(" presented at ", " παρουσιάστηκε στο ");
  const text = item.text
    .replace("Conference paper published at ", "Δημοσίευση σε συνέδριο στο ")
    .replace("Journal article, ", "Άρθρο σε επιστημονικό περιοδικό, ")
    .replace("Invited conference paper on ", "Προσκεκλημένη εργασία για ")
    .replace("Presented at ETS in ", "Παρουσιάστηκε στο ETS στο ");

  return { ...item, title, text };
}

function formatMonth(date: string, locale: Locale): string {
  const [year, month] = date.split("-").map(Number);
  if (!month) return String(year);
  return new Intl.DateTimeFormat(locale === "el" ? "el-GR" : "en", { month: "short", year: "numeric" }).format(
    new Date(year, month - 1, 1),
  );
}

export const NewsTimeline: React.FC<NewsTimelineProps> = ({ previewCount, locale = "en" }) => {
  const text = siteText[locale];
  const sortedNews = [...news].sort((first, second) => second.date.localeCompare(first.date));
  const visibleNews = previewCount ? sortedNews.slice(0, previewCount) : sortedNews;
  const years = [...new Set(visibleNews.map((item) => item.date.slice(0, 4)))].sort((a, b) =>
    b.localeCompare(a),
  );
  const groups = previewCount
    ? [{ year: "", items: visibleNews }]
    : years.map((year) => ({
        year,
        items: visibleNews.filter((item) => item.date.startsWith(year)),
      }));

  return (
    <Column as="section" id="recent-news" className={styles.section} fillWidth gap="m">
      {previewCount && (
        <Heading as="h2" variant="display-strong-xs">
          {text.recentNews}
        </Heading>
      )}
      <div id="recent-news-list">
        {groups.map((group) => (
          <section key={group.year || "preview"}>
            {group.year && (
              <Heading
                className={styles.year}
                as="h2"
                id={`news-${group.year}`}
                variant="heading-strong-l"
              >
                {group.year}
              </Heading>
            )}
            <div className={styles.timeline}>
              {group.items.map((item) => (
                  (() => {
                    const localized = localizedItem(item, locale);
                    const tag =
                      locale === "el"
                        ? { Career: "Καριέρα", Paper: "Δημοσίευση", Talk: "Ομιλία", Teaching: "Διδασκαλία" }[item.tag ?? ""]
                        : item.tag;
                    return (
                      <article className={styles.entry} key={`${item.date}-${item.title}`}>
                        <Column className={styles.dateMeta} gap="4" horizontal="end">
                          <Text className={styles.date} variant="body-default-s" onBackground="neutral-weak">
                            {formatMonth(item.date, locale)}
                          </Text>
                          {tag && <Tag size="s">{tag}</Tag>}
                        </Column>
                        <div className={styles.marker} aria-hidden="true">
                          <span className={styles.dot} />
                        </div>
                        <Column className={styles.body} gap="4">
                          <Text variant="body-strong-m">{localized.title}</Text>
                          <Text
                            as="span"
                            variant="body-default-s"
                            onBackground="neutral-weak"
                          >
                            {localized.text}
                            {item.link && (
                              <>
                                {" "}
                                <a
                                  className={styles.paperLink}
                                  href={item.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={siteText[locale].openPaper}
                                  title={siteText[locale].openPaper}
                                >
                                  <Icon name="paperclip" size="s" />
                                </a>
                              </>
                            )}
                          </Text>
                        </Column>
                      </article>
                    );
                  })()
              ))}
            </div>
          </section>
        ))}
      </div>
      {previewCount && (
        <Row>
          <Button href="/news" variant="tertiary" size="s" suffixIcon="arrowRight">
            {text.seeAllNews}
          </Button>
        </Row>
      )}
    </Column>
  );
};