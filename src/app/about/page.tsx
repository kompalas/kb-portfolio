import { ResearchIcon } from "@/components/ResearchIcon";
import { ProjectSlideshowLink } from "@/components/about/ProjectSlideshowLink";
import { TeachingSectionLink } from "@/components/about/TeachingSectionLink";
import TableOfContents from "@/components/about/TableOfContents";
import styles from "@/components/about/about.module.scss";
import { about, baseURL, person, social } from "@/resources";
import { cvFiles, siteText, type Locale } from "@/resources/i18n";
import { getSiteLocale } from "@/utils/language";
import { createPageMetadata } from "@/utils/metadata";
import {
  Avatar,
  Button,
  Column,
  Heading,
  Icon,
  IconButton,
  Media,
  Row,
  Schema,
  SmartLink,
  Tag,
  Text,
} from "@once-ui-system/core";
import React from "react";

const greekExperience = [
  {
    company: "Ελληνικό Κέντρο Αμυντικής Καινοτομίας (ΕΛΚΑΚ)",
    role: "Επιστημονικός Σύμβουλος - Έφεδρος Ανθυπολοχαγός",
    achievements: [
      "Μέλος της ομάδας του τμήματος Πληροφορικής του ΕΛΚΑΚ.",
      "Υποστήριξη του CIO της εταιρείας.",
      "Εκπλήρωση της υποχρεωτικής στρατιωτικής θητείας μέσω του σώματος Ειδικών Επιστημόνων.",
    ],
  },
  {
    company: "Τμήμα Μηχανικών Η/Υ & Πληροφορικής (CEID), Πανεπιστήμιο Πατρών",
    role: "Μεταδιδακτορικός Ερευνητής",
    achievements: [
      <>
        Επικεφαλής ομάδας στο έργο <span><strong>AutoPNN</strong>{" "}<ProjectSlideshowLink id="autopnn" name="AutoPNN" locale="el" />.</span>
        <ul>
          <li>Ανάπτυξη αυτοματοποιημένου πλαισίου υλικού/λογισμικού για συν-σχεδιασμό επιταχυντών edge AI και μοντέλων μηχανικής μάθησης με πολύ χαμηλές απαιτήσεις πόρων για εύκαμπτα ηλεκτρονικά.</li>
          <li>Εκπαίδευση νευρωνικών δικτύων με ενσωματωμένη διαφορίσιμη επιλογή χαρακτηριστικών και ανθεκτικότητα σε διακυμάνσεις.</li>
        </ul>
      </>,
      <>
        Ερευνητικός συνεργάτης στο έργο <span><strong>NA³OS</strong>{" "}<ProjectSlideshowLink id="na3os" name="NA³OS" locale="el" />.</span>
        <ul>
          <li>Διερεύνηση αποδοτικού συμπερασμού TinyML σε FPGA SoC και ενσωματωμένους συνεπεξεργαστές RISC-V: διάσπαση πινάκων, σχεδιασμός επιταχυντών με δυνάμεις του δύο και κανονικοποιημένη εκπαίδευση TinyML με επίγνωση υλικού.</li>
        </ul>
      </>,
      <span key="patras-thesis-supervision">
        Επίβλεψη αρκετών πτυχιακών και μεταπτυχιακών εργασιών<TeachingSectionLink locale="el" />
      </span>,
    ],
  },
  {
    company: "Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT)",
    role: "Ερευνητής Διδακτορικού Επιπέδου",
    achievements: [
      <>
        <span>Έργο <strong>MANNHEIM-CeCaS</strong>{" "}<ProjectSlideshowLink id="mannheim-cecas" name="MANNHEIM-CeCaS" locale="el" />: συν-σχεδιασμός επιταχυντή υλικού και μοντέλων όρασης, τμηματοποίησης και ανίχνευσης κοντά στους αισθητήρες· ανάπτυξη αλγορίθμου χρονοπρογραμματισμού μεταξύ κεντρικού server οχήματος και edge SoC· συνεισφορά στη μελέτη σκοπιμότητας σχεδιασμού αυτοκινητιστικού επιπέδου με Bosch, Continental και Infineon.</span>
      </>,
      <>
        <span>Έργο <strong>ACCROSS</strong>{" "}<ProjectSlideshowLink id="accross" name="ACCROSS" locale="el" />: διερεύνηση μειωμένων περιθωρίων ασφαλείας στον σχεδιασμό κυκλωμάτων και ανάπτυξη αφηρημένων μοντέλων προσεγγιστικής υπολογιστικής στη μηχανική μάθηση.</span>
      </>,
      <span key="kit-teaching-supervision">
        Επίβλεψη μεταπτυχιακών εργασιών και συνδιδασκαλία μαθημάτων<TeachingSectionLink locale="el" />
      </span>,
    ],
  },
  {
    company: "Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH)",
    role: "Ερευνητής",
    achievements: [
      <>
        <span><strong>SMARTBEEing</strong>{" "}<ProjectSlideshowLink id="smartbeeing" name="SMARTBEEing" locale="el" />: ανάπτυξη αλγορίθμου DSP για ακουστικά σήματα σε ενσωματωμένους συνεπεξεργαστές.</span>
      </>,
      <>
        <span><strong>ICE</strong>{" "}<ProjectSlideshowLink id="ice" name="ICE" locale="el" />: εκπαίδευση νευρωνικών δικτύων για εφαρμογές επαυξημένης πραγματικότητας και ανάλυση προδιαγραφών.</span>
      </>,
      <>
        <span><strong>SafeSchools</strong>{" "}<ProjectSlideshowLink id="safeschools" name="SafeSchools" locale="el" />: ανάπτυξη αλγορίθμων DSP για συλλογή και προεπεξεργασία δεδομένων σε συστήματα προστασίας από σεισμούς.</span>
      </>,
    ],
  },
  {
    company: "Unique Technology Ltd.",
    role: "Τεχνικός Υπολογιστών (Πρακτική Άσκηση)",
    achievements: [
      "Συντήρηση υλικού και λογισμικού και διαμόρφωση συστημάτων.",
      "Συναρμολόγηση επιτραπέζιων υπολογιστών.",
    ],
  },
  {
    company: "Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH)",
    role: "Βοηθός Διδασκαλίας",
    achievements: [
      "Διόρθωση εργασιών προπτυχιακών φοιτητών.",
      "Τεχνική υποστήριξη για εξ αποστάσεως εξετάσεις.",
    ],
  },
];

const greekStudies = [
  {
    name: "Διδακτορικό στην Πληροφορική/Μηχανική Η.Υ.",
    place: "Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT), Γερμανία",
    timeframe: "Oct 2020 - Jul 2024",
    description:
      "Διατριβή: Cross-Layer Approximation Techniques for Synthesis and Optimization of Machine Learning Accelerators. Παράλληλη σύνδεση με το Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH).",
  },
  {
    name: "Μεταπτυχιακό στην Ηλεκτρονική και τις Τηλεπικοινωνίες",
    place: "Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH)",
    timeframe: "Oct 2018 - Sep 2020",
    description: (
      <>
        Εστίαση σε ενσωματωμένα συστήματα (FPGA, μικροελεγκτές, Raspberry Pi), ψηφιακό σχεδιασμό και δίκτυα αισθητήρων.<br />
        Μεταπτυχιακή εργασία στην ανεπιτήρητη μηχανική μάθηση για εφαρμογές υγείας: "Fatigue Detection Using Deep Long Short-Term Memory Autoencoders".<br />
        Βαθμός 9,95/10 - {" "}
        <strong style={{ color: "var(--accent-on-background-weak)" }}>
          ο υψηλότερος στην ιστορία του προγράμματος
        </strong>
      </>
    ),
  },
  {
    name: "Πτυχίο στη Φυσική",
    place: "Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH)",
    timeframe: "Oct 2013 - Jun 2018",
    description: (
      <>
        Εστίαση στον αναλογικό και ψηφιακό σχεδιασμό.<br />
        Πτυχιακή εργασία στην επιβλεπόμενη μηχανική μάθηση για εφαρμογές υγείας: "Implementation of Shallow Neural Network for ECG Analysis and Heartbeat Classification".<br />
        Βαθμός 7,9/10.
      </>
    ),
  },
];

const greekTeaching = [
  {
    activity: "Επιβλέπων Διδακτορικών",
    place: "Τμήμα Μηχανικών Η/Υ & Πληροφορικής (CEID), Πανεπιστήμιο Πατρών",
    timeframe: "2024 - 2025",
    description: "Επίβλεψη δύο υποψηφίων διδακτόρων:",
    bullets: [
      "Ενσωμάτωση ταξινόμησης μηχανικής μάθησης σε εκτυπωμένα και εύκαμπτα ηλεκτρονικά",
      "Εκπαίδευση και συμπερασμός TinyML σε ενσωματωμένες πλατφόρμες εξαιρετικά περιορισμένων πόρων",
    ],
  },
  {
    activity: "Επιβλέπων Μεταπτυχιακών Εργασιών",
    place: "Τμήμα Μηχανικών Η/Υ & Πληροφορικής (CEID), Πανεπιστήμιο Πατρών",
    timeframe: "2024 - 2025",
    description:
      "Επίβλεψη τριών μεταπτυχιακών εργασιών για συμπερασμό μηχανικής μάθησης με επίγνωση υλικού και περιορισμένων πόρων σε εκτυπωμένα και εύκαμπτα ηλεκτρονικά.",
  },
  {
    activity: "Επιβλέπων Μεταπτυχιακής Εργασίας",
    place: "Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT)",
    timeframe: "Oct 2022 - May 2023",
    bullets: [
      "Εκπαίδευση με επίγνωση υλικού και κανονικοποίηση για αραίωση Transformers.",
      'Τίτλος εργασίας: "Slimmable Neural Networks".',
    ],
  },
  {
    activity: "Διδασκαλία Προπτυχιακών και Μεταπτυχιακών Μαθημάτων",
    place: "Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT)",
    timeframe: "WS 2021 - SS 2024",
    description: "Διδασκαλία μαθημάτων και σεμιναρίων σε προπτυχιακό και μεταπτυχιακό επίπεδο.",
    bullets: [
      "Internet-of-Things (IoT) Lab - Συνδιδασκαλία",
      "Embedded Systems II - Συνδιδασκαλία διαλέξεων",
      "Embedded ML Seminar - Επίβλεψη",
    ],
  },
  {
    activity: "Βοηθός Διδασκαλίας",
    place: "Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH)",
    timeframe: "Feb 2014 - Jul 2014",
    description: "Διόρθωση εργασιών προπτυχιακών φοιτητών και τεχνική υποστήριξη εξ αποστάσεως εξετάσεων.",
  },
];

const englishMonths: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function formatAboutDate(value: string, locale: Locale) {
  if (locale !== "el") return value;

  const formatPart = (part: string) => {
    const fullDate = part.match(/^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/);
    const monthYear = part.match(/^([A-Z][a-z]{2}) (\d{4})$/);
    const month = fullDate?.[1] ?? monthYear?.[1];
    const year = Number(fullDate?.[3] ?? monthYear?.[2]);
    const monthIndex = month ? englishMonths[month] : undefined;

    if (monthIndex === undefined || !Number.isInteger(year)) return part;

    const date = new Date(Date.UTC(year, monthIndex, fullDate ? Number(fullDate[2]) : 1));
    const options: Intl.DateTimeFormatOptions = fullDate
      ? { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
      : { month: "long", year: "numeric", timeZone: "UTC" };

    return new Intl.DateTimeFormat("el-GR", options).format(date);
  };

  return value.split(/\s+-\s+/).map(formatPart).join(" – ");
}

function SectionHeading({ id, title, icon }: { id: string; title: string; icon: string }) {
  return (
    <Row
      id={id}
      className={styles.sectionHeading}
      fillWidth
      horizontal="center"
      vertical="center"
      gap="8"
      marginBottom="m"
    >
      <Text className={styles.sectionEmoji} aria-hidden="true">
        {icon}
      </Text>
      <Heading as="h2" align="center" onBackground="neutral-strong" variant="display-strong-s">
        {title}
      </Heading>
      <Text className={styles.sectionEmoji} aria-hidden="true">
        {icon}
      </Text>
    </Row>
  );
}

export async function generateMetadata() {
  return createPageMetadata({
    title: about.title,
    description: about.description,
    image: `/api/og/generate?title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });
}

export default async function About() {
  const locale = await getSiteLocale();
  const text = siteText[locale];
  const isGreek = locale === "el";
  const essentialSocial = social.filter((item) => item.essential && item.link);
  const structure = [
    {
      id: about.intro.title,
      title: text.introduction,
      display: about.intro.display,
    },
    {
      id: about.work.title,
      title: text.professionalExperience,
      display: about.work.display,
    },
    {
      id: about.studies.title,
      title: text.studies,
      display: about.studies.display,
    },
    {
      id: about.teaching.title,
      title: text.teaching,
      display: about.teaching.display,
    },
    {
      id: about.technical.title,
      title: text.technicalSkills,
      display: about.technical.display,
    },
    {
      id: about.publications.title,
      title: text.publications,
      display: about.publications.display,
    },
    {
      id: about.talks.title,
      title: text.talks,
      display: about.talks.display,
    },
    {
      id: about.languages.title,
      title: text.languages,
      display: about.languages.display,
    },
    {
      id: about.interests.title,
      title: text.interests,
      display: about.interests.display,
    },
  ];
  return (
    <Column maxWidth="m">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Row fillWidth gap="xl" s={{ direction: "column" }} horizontal="start">
        {about.avatar.display && (
          <Column className={styles.sidebar} flex={3} gap="s">
            <Avatar src={person.avatar} size="xl" aria-label={person.name} />
            <Heading as="h1" className={styles.profileName} variant="heading-strong-l">
              {person.name}
            </Heading>
            <Text className={styles.profileRole} variant="body-default-m">
              {isGreek ? "Hardware Engineer & Μεταδιδακτορικός Ερευνητής σε Edge AI" : person.role}
            </Text>
            <Row gap="8" vertical="center" textVariant="body-default-s">
              <Icon onBackground="accent-weak" name="globe" />
              {text.location}
            </Row>
            {essentialSocial.length > 0 && (
              <Row paddingY="4" gap="4" wrap>
                {essentialSocial
                  .filter((item) => !item.link?.startsWith("mailto:"))
                  .map((item) => (
                    <IconButton
                      key={item.name}
                      href={item.link}
                      icon={item.icon}
                      tooltip={item.name}
                      aria-label={item.name}
                      size="s"
                      variant="secondary"
                    />
                  ))}
                {essentialSocial
                  .filter((item) => item.link?.startsWith("mailto:"))
                  .map((item) => (
                    <IconButton
                      key={item.name}
                      href={item.link}
                      icon={item.icon}
                      tooltip={item.name}
                      aria-label={item.name}
                      size="s"
                      variant="secondary"
                    />
                  ))}
                <Button
                  href={cvFiles[locale]}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="s"
                  weight="default"
                  suffixIcon="arrowUpRightFromSquare"
                >
                  {text.cv}
                </Button>
              </Row>
            )}
            <TableOfContents structure={structure} display={about.tableOfContent.display} />
          </Column>
        )}
        <Column className={styles.content} flex={9} maxWidth={40}>
          {about.intro.display && (
            <Column
              id={about.intro.title}
              className={styles.introduction}
              textVariant="body-default-l"
              fillWidth
              gap="m"
              marginBottom="xl"
            >
              {isGreek ? (
                <>
                  <p>
                    Είμαι hardware engineer και μεταδιδακτορικός ερευνητής στο Edge AI, με υπόβαθρο στη Φυσική.
                    Η έρευνά μου βρίσκεται στο σημείο όπου
                    η μηχανική μάθηση και η σχεδίαση υλικού συναντιούνται: συν-σχεδιάζω μοντέλα και
                    επιταχυντές ώστε να λειτουργούν με αυστηρούς περιορισμούς ισχύος, επιφάνειας και
                    μνήμης.
                  </p>
                  <p>
                    Ολοκλήρωσα το διδακτορικό μου στην Πληροφορική & Computer Engineering στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT) το 2024, με διατριβή στις
                    τεχνικές διαστρωματικής προσέγγισης για τη σύνθεση και βελτιστοποίηση επιταχυντών
                    μηχανικής μάθησης. Στη συνέχεια ηγήθηκα του έργου AutoPNN στο Τμήμα Μηχανικών Η/Υ & Πληροφορικής (CEID), Πανεπιστήμιο Πατρών,
                    για τον αυτοματοποιημένο σχεδιασμό edge AI σε εύκαμπτα και φορητά ηλεκτρονικά.
                  </p>
                </>
              ) : about.intro.description}
            </Column>
          )}

          {about.work.display && (
            <>
              <SectionHeading id={about.work.title} title={text.professionalExperience} icon="💼" />
              <Column fillWidth gap="l" marginBottom="40">
                {about.work.experiences.map((experience, index) => (
                  <Column
                    key={`${experience.company}-${experience.role}-${index}`}
                    fillWidth
                  >
                    {(() => {
                      const localized = isGreek ? greekExperience[index] : experience;
                      return (
                        <>
                    <Row fillWidth horizontal="between" vertical="center" marginBottom="4">
                      <Text id={`experience-${index}`} variant="heading-strong-m">
                        {localized.role}
                      </Text>
                      <Text variant="heading-default-xs" onBackground="neutral-weak">
                        {formatAboutDate(experience.timeframe, locale)}
                      </Text>
                    </Row>
                    <Text variant="body-strong-m" onBackground="neutral-strong" marginBottom="m">
                      {localized.company}
                    </Text>
                    <Column as="ul" gap="16">
                      {experience.achievements.map(
                        (achievement: React.ReactNode, index: number) => (
                          <Text
                            as="li"
                            variant="body-default-m"
                            key={`${experience.company}-${index}`}
                          >
                            {isGreek ? localized.achievements[index] : achievement}
                          </Text>
                        ),
                      )}
                    </Column>
                    {experience.images && experience.images.length > 0 && (
                      <Row fillWidth paddingTop="m" paddingLeft="40" gap="12" wrap>
                        {experience.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={image.width}
                            height={image.height}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                        </>
                      );
                    })()}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.studies.display && (
            <>
              <SectionHeading id={about.studies.title} title={text.studies} icon="🎓" />
              <Column fillWidth gap="l" marginBottom="40">
                {about.studies.institutions.map((institution, index) => {
                  const localized = isGreek ? greekStudies[index] : institution;
                  return (
                    <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                      <Row fillWidth horizontal="between" vertical="center">
                        <Text id={`study-${index}`} variant="heading-strong-m">
                          {localized.name}
                        </Text>
                        <Text variant="body-default-s" onBackground="neutral-weak">
                          {formatAboutDate(localized.timeframe, locale)}
                        </Text>
                      </Row>
                      <Text variant="body-strong-s" onBackground="neutral-strong">
                        {localized.place}
                      </Text>
                      <Text variant="body-default-m" onBackground="neutral-weak">
                        {localized.description}
                      </Text>
                    {index === 0 && (
                      <a
                        href={`https://freader.ekt.gr/eadd/index.php?doc=57080&lang=${isGreek ? "el" : "en"}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: "var(--brand-on-background-strong)",
                          fontSize: "0.9rem",
                          textDecoration: "underline",
                          textUnderlineOffset: "3px",
                        }}
                      >
                        <ResearchIcon />
                        {isGreek ? "Προβολή διδακτορικής διατριβής" : "View PhD thesis"}
                      </a>
                    )}
                    </Column>
                  );
                })}
              </Column>
            </>
          )}

          {about.teaching.display && (
            <Column fillWidth marginBottom="xl">
              <SectionHeading id={about.teaching.title} title={text.teaching} icon="🎓" />
              <Column fillWidth gap="m">
                {about.teaching.items.map((item, index) => {
                  const localized = isGreek ? greekTeaching[index] : item;
                  return (
                    <Column key={`${item.activity}-${index}`} fillWidth gap="4">
                      <Row fillWidth horizontal="between" vertical="center" gap="m">
                        <Text variant="heading-strong-m">{localized.activity}</Text>
                        <Text variant="body-default-s" onBackground="neutral-weak">
                          {formatAboutDate(localized.timeframe, locale)}
                        </Text>
                      </Row>
                      <Text variant="body-strong-s" onBackground="neutral-strong">
                        {localized.place}
                      </Text>
                      {localized.description && (
                        <Text variant="body-default-m" onBackground="neutral-weak">
                          {localized.description}
                        </Text>
                      )}
                      {localized.bullets && localized.bullets.length > 0 && (
                        <Column as="ul" gap="8">
                          {localized.bullets.map((bullet) => (
                            <Text as="li" variant="body-default-m" onBackground="neutral-weak" key={bullet}>
                              {bullet}
                            </Text>
                          ))}
                        </Column>
                      )}
                    </Column>
                  );
                })}
              </Column>
            </Column>
          )}

          {about.technical.display && (
            <>
              <SectionHeading id={about.technical.title} title={text.technicalSkills} icon="⚙️" />
              <Column fillWidth gap="l" marginBottom="xl">
                {about.technical.skills.map((skill, index) => (
                  <Column key={`${skill}-${index}`} fillWidth gap="4">
                    <Text id={`skill-${index}`} variant="heading-strong-l">
                      {isGreek
                        ? [
                            "Προγραμματισμός & Scripting",
                            "Πλαίσια Μηχανικής Μάθησης",
                            "Σχεδίαση Υλικού & Εργαλεία EDA",
                            "Επιστημονικά & Μηχανικά Εργαλεία",
                            "Ανάπτυξη & Παραγωγικότητα",
                          ][index]
                        : skill.title}
                    </Text>
                    <Text variant="body-default-m" onBackground="neutral-weak">
                      {skill.description}
                    </Text>
                    {skill.tags && skill.tags.length > 0 && (
                      <Row wrap gap="8" paddingTop="8">
                        {skill.tags.map((tag, tagIndex) => (
                          <Tag key={`${skill.title}-${tagIndex}`} size="l" prefixIcon={tag.icon}>
                            {tag.name}
                          </Tag>
                        ))}
                      </Row>
                    )}
                    {skill.images && skill.images.length > 0 && (
                      <Row fillWidth paddingTop="m" gap="12" wrap>
                        {skill.images.map((image, index) => (
                          <Row
                            key={index}
                            border="neutral-medium"
                            radius="m"
                            minWidth={image.width}
                            height={image.height}
                          >
                            <Media
                              enlarge
                              radius="m"
                              sizes={image.width.toString()}
                              alt={image.alt}
                              src={image.src}
                            />
                          </Row>
                        ))}
                      </Row>
                    )}
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.publications.display && (
            <Column fillWidth marginBottom="xl">
              <SectionHeading
                id={about.publications.title}
                title={text.publications}
                icon="📚"
              />
              {about.publications.groups.map((group, groupIndex) => (
                <Column key={group.title} fillWidth marginBottom="l">
                  <Heading
                    as="h3"
                    id={`publication-group-${groupIndex}`}
                    variant="heading-strong-l"
                    onBackground="neutral-weak"
                    align="center"
                    marginBottom="m"
                  >
                    {isGreek
                      ? groupIndex === 0
                        ? text.journals
                        : text.conferences
                      : group.title}
                  </Heading>
                  <Column as="ul" gap="m">
                    {group.items.map((publication, publicationIndex) => (
                      <Text
                        as="li"
                        variant="body-default-m"
                        key={publication.doi}
                      >
                        <Text as="span" weight="strong" onBackground="brand-medium">
                          [{groupIndex === 0 ? "J" : "C"}{publicationIndex + 1}]
                        </Text>{" "}
                        {publication.authors}. "{publication.title}."{" "}
                        <Text as="span" onBackground="neutral-weak">
                          {publication.venue}, {formatAboutDate(publication.date, locale)}.
                        </Text>{" "}
                        <SmartLink href={`https://doi.org/${publication.doi}`}>
                          DOI
                        </SmartLink>
                      </Text>
                    ))}
                  </Column>
                </Column>
              ))}
            </Column>
          )}

          {about.talks.display && (
            <Column fillWidth marginBottom="xl">
              <SectionHeading id={about.talks.title} title={text.talks} icon="🎤" />
              {about.talks.groups.map((group, groupIndex) => (
                <Column key={group.title} fillWidth marginBottom="l">
                  <Heading
                    as="h3"
                    id={`talk-group-${groupIndex}`}
                    variant="heading-strong-l"
                    onBackground="neutral-weak"
                    align="center"
                    marginBottom="m"
                  >
                    {isGreek
                      ? groupIndex === 0
                        ? text.invitedTalks
                        : text.conferenceTalks
                      : group.title}
                  </Heading>
                  <Column as="ul" gap="m">
                    {group.items.map((talk) => (
                      <Text
                        as="li"
                        variant="body-default-m"
                        key={`${talk.event}-${talk.title}`}
                      >
                        <Text as="span" weight="strong">
                          {talk.title}
                        </Text>{" "}
                        <Text as="span" onBackground="neutral-weak">
                          {talk.event}, {formatAboutDate(talk.date, locale)}, {talk.location}.
                        </Text>
                      </Text>
                    ))}
                  </Column>
                </Column>
              ))}
            </Column>
          )}

          {about.languages.display && (
            <Column fillWidth marginBottom="xl">
              <SectionHeading id={about.languages.title} title={text.languages} icon="🌐" />
              <Column fillWidth gap="m">
                {about.languages.items.map((language, index) => (
                  <Column key={language.name} id={`language-${index}`} fillWidth gap="2">
                    <Row fillWidth horizontal="between" vertical="center">
                      <Text variant="body-strong-m">
                        {isGreek
                          ? { English: "Αγγλικά", Spanish: "Ισπανικά", German: "Γερμανικά", Greek: "Ελληνικά" }[language.name]
                          : language.name}
                      </Text>
                      <Row
                        className={styles.languageBubbles}
                        gap="4"
                        role="img"
                        aria-label={`${language.level} out of 5 proficiency`}
                      >
                        {Array.from({ length: 5 }, (_, bubbleIndex) => {
                          const full = language.level >= bubbleIndex + 1;
                          const partial = !full && language.level > bubbleIndex;
                          return (
                            <span
                              className={`${styles.languageBubble} ${full ? styles.filledBubble : ""} ${partial ? styles.partialBubble : ""}`}
                              key={bubbleIndex}
                            />
                          );
                        })}
                      </Row>
                    </Row>
                    <Text variant="body-default-s" onBackground="neutral-weak">
                      {isGreek
                        ? {
                            "C2 - Full professional proficiency": "C2 - Πλήρης επαγγελματική επάρκεια",
                            "B2 - Upper-intermediate proficiency": "B2 - Μέσο προς προχωρημένο επίπεδο",
                            "Basic knowledge & communication": "Βασικές γνώσεις & επικοινωνία",
                            "Native - Mother tongue": "Μητρική γλώσσα",
                          }[language.proficiency]
                        : language.proficiency}
                    </Text>
                  </Column>
                ))}
              </Column>
            </Column>
          )}

          {about.interests.display && (
            <Column fillWidth marginBottom="xl">
              <SectionHeading id={about.interests.title} title={text.interests} icon="🎸" />
              <Row fillWidth wrap gap="8">
                {about.interests.items.map((interest) => (
                  <Tag key={interest} size="l">
                    {isGreek
                      ? interest === "Semi-pro basketball player"
                        ? "Μπάσκετ σε ημι-επαγγελματικό επίπεδο"
                        : "Λάτρης της κιθάρας"
                      : interest}
                  </Tag>
                ))}
              </Row>
            </Column>
          )}
        </Column>
      </Row>
    </Column>
  );
}
