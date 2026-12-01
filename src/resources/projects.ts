export type ProjectCitation = {
  title: string;
  url: string;
};

export type ProjectDetailBlock =
  | { type: "paragraph"; text: string }
  | { type: "image"; src: string; alt: string };

export type Project = {
  id: string;
  title: string;
  kind: "research" | "code";
  period: string;
  periodEl: string;
  role: string;
  roleEl: string;
  link: string;
  image: string;
  description: string;
  descriptionEl: string;
  roleDescription: string;
  roleDescriptionEl: string;
  details: string;
  detailsEl: string;
  detailsContent?: { en: ProjectDetailBlock[]; el: ProjectDetailBlock[] };
  citation?: ProjectCitation;
  downloadUrl?: string;
};

export const projects: Project[] = [
  {
    id: "autopnn",
    title: "AutoPNN",
    kind: "research",
    period: "Jul 2024 - Oct 2025",
    periodEl: "Ιούλ 2024 - Οκτ 2025",
    role: "Research Team Leader",
    roleEl: "Επικεφαλής Ερευνητικής Ομάδας",
    link: "https://autopnn.github.io",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1jV4heYMcd5wU8uG15kOlVEFXVmJRqHK1",
    image: "/images/projects/autopnn/logo2.png",
    description:
      "Printed electronics can put intelligence on smart packaging, diagnostic strips and wearable patches, but their large feature sizes and limited power make conventional machine learning circuits difficult to build. AutoPNN develops an automated design flow for printed neural networks that coordinates model exploration, neural-network simplification and hardware approximation to meet user-defined accuracy, area and energy constraints.",
    descriptionEl:
      "Τα εκτυπωμένα ηλεκτρονικά μπορούν να προσθέσουν υπολογιστικές δυνατότητες σε έξυπνες συσκευασίες, διαγνωστικές ταινίες και φορετά επιθέματα, όμως οι μεγάλες διαστάσεις των στοιχείων και οι περιορισμένες πηγές ενέργειας δυσκολεύουν την υλοποίηση κυκλωμάτων μηχανικής μάθησης. Το AutoPNN αναπτύσσει μια αυτοματοποιημένη ροή σχεδιασμού εκτυπωμένων νευρωνικών δικτύων, συνδυάζοντας την εξερεύνηση μοντέλων, την απλοποίηση νευρωνικών δικτύων και την εφαρμογή προσεγγιστικών τεχνικών στο υλικό, ώστε να ικανοποιούνται οι περιορισμοί ακρίβειας, επιφάνειας και ενέργειας.",
    roleDescription:
      "I led the team working on AutoPNN at the Computer Engineering & Informatics Department (CEID), University of Patras, focusing on hardware-aware neural architecture search and approximate hardware design.",
    roleDescriptionEl:
      "Οδήγησα την ομάδα που εργάστηκε στο AutoPNN στο Τμήμα Μηχανικών Η/Υ & Πληροφορικής (CEID), Πανεπιστήμιο Πατρών, εστιάζοντας στην αναζήτηση νευρωνικών αρχιτεκτονικών με επίγνωση υλικού και στον προσεγγιστικό σχεδιασμό υλικού.",
    details:
      "The framework's online optimization combines hardware-aware neural architecture search with neural minimization and hardware-approximation search. Offline tooling supplies libraries of approximate arithmetic units, hardware templates and surrogate models for area and accuracy, avoiding prohibitively expensive synthesis and simulation for every candidate. The project also investigates voltage scaling and extends the flow beyond conventional MLPs to other classifier and implementation styles. The goal is practical, battery-powered printed ML within explicit user and technology constraints.",
    detailsEl:
      "Η διαδικασία βελτιστοποίησης συνδυάζει αναζήτηση νευρωνικών αρχιτεκτονικών με επίγνωση υλικού, απλοποίηση των νευρωνικών δικτύων και αναζήτηση προσεγγιστικών υλοποιήσεων. Η υποστηρικτική υποδομή περιλαμβάνει βιβλιοθήκες προσεγγιστικών αριθμητικών μονάδων, πρότυπα υλικού και μοντέλα εκτίμησης επιφάνειας και ακρίβειας, ώστε να αποφεύγονται οι ιδιαίτερα χρονοβόρες συνθέσεις και προσομοιώσεις για κάθε υποψήφια λύση. Το έργο εξετάζει επίσης κλιμάκωση τάσης και επεκτείνει τη ροή πέρα από τα συμβατικά MLP, με στόχο πρακτικούς, αυτόνομους ταξινομητές για εκτυπωμένα ηλεκτρονικά και σαφείς περιορισμούς τεχνολογίας και εφαρμογής.",
    detailsContent: {
      en: [
        {
          type: "paragraph",
          text: "AutoPNN's proposal puts design automation at the center: printed circuits have large devices, low integration density and high latency, so each classifier must be carefully tailored to strict area, energy and accuracy budgets. The project aims to automate that specialization instead of relying on costly manual design cycles.",
        },
        {
          type: "image",
          src: "/images/projects/autopnn/framework.png",
          alt: "AutoPNN software and hardware design framework",
        },
        {
          type: "paragraph",
          text: "The proposed flow co-optimizes the neural model and its printed implementation. Its search combines hardware-aware model exploration and neural minimization with approximate circuit selection, while offline libraries of arithmetic blocks, hardware templates and surrogate cost models reduce the need to synthesize and simulate every candidate. The proposal also studies voltage scaling and robustness to device variation, with differentiable feature selection supporting sensor-to-classifier co-design.",
        },
        {
          type: "paragraph",
          text: "The accompanying AutoPNN paper situates this work in printed and flexible electronics, where low-cost, conformal devices could bring inference to smart packaging, disposable diagnostics and wearables. It reviews prior results in which classifier simplification shifted the dominant sensor-interface cost to the analogue-to-digital converter, motivating joint optimization of the sensor interface and classifier.",
        },
      ],
      el: [
        {
          type: "paragraph",
          text: "Η πρόταση του AutoPNN τοποθετεί την αυτοματοποίηση σχεδιασμού στο επίκεντρο: τα εκτυπωμένα κυκλώματα έχουν μεγάλα στοιχεία, χαμηλή πυκνότητα ολοκλήρωσης και υψηλή καθυστέρηση, επομένως κάθε ταξινομητής πρέπει να προσαρμόζεται προσεκτικά σε αυστηρούς περιορισμούς επιφάνειας, ενέργειας και ακρίβειας. Το έργο στοχεύει στην αυτοματοποίηση αυτής της εξειδίκευσης αντί για δαπανηρούς χειροκίνητους κύκλους σχεδιασμού.",
        },
        {
          type: "image",
          src: "/images/projects/autopnn/framework.png",
          alt: "Πλαίσιο σχεδιασμού λογισμικού και υλικού του AutoPNN",
        },
        {
          type: "paragraph",
          text: "Η προτεινόμενη ροή συν-βελτιστοποιεί το νευρωνικό μοντέλο και την εκτυπωμένη υλοποίησή του. Η αναζήτηση συνδυάζει εξερεύνηση μοντέλων με επίγνωση υλικού και ελαχιστοποίηση νευρωνικών δικτύων με επιλογή προσεγγιστικών κυκλωμάτων, ενώ βιβλιοθήκες αριθμητικών μονάδων, πρότυπα υλικού και μοντέλα εκτίμησης κόστους μειώνουν την ανάγκη σύνθεσης και προσομοίωσης κάθε υποψήφιας λύσης. Η πρόταση εξετάζει επίσης την κλιμάκωση τάσης και την ανθεκτικότητα στις διακυμάνσεις των συσκευών, με διαφορίσιμη επιλογή χαρακτηριστικών για τον συν-σχεδιασμό αισθητήρα και ταξινομητή.",
        },
        {
          type: "paragraph",
          text: "Η συνοδευτική εργασία AutoPNN εντάσσει την έρευνα στα εκτυπωμένα και εύκαμπτα ηλεκτρονικά, όπου οι οικονομικές, προσαρμόσιμες συσκευές μπορούν να φέρουν συμπερασμό σε έξυπνες συσκευασίες, διαγνωστικά μίας χρήσης και φορετά συστήματα. Παρουσιάζει προηγούμενα αποτελέσματα σύμφωνα με τα οποία, μετά την απλοποίηση του ταξινομητή, ο μετατροπέας αναλογικού σε ψηφιακό μπορεί να γίνει το κυρίαρχο κόστος της διασύνδεσης με τον αισθητήρα, αιτιολογώντας τη συν-βελτιστοποίηση αισθητήρα και ταξινομητή.",
        },
      ],
    },
  },
  {
    id: "flexaf",
    title: "FlexAf",
    kind: "code",
    period: "Jul 2025 - Sep 2025",
    periodEl: "Ιούλ 2025 - Σεπ 2025",
    role: "Head Developer",
    roleEl: "Επικεφαλής Προγραμματιστής",
    link: "https://github.com/kompalas/flexaf",
    image: "/images/projects/flexaf/system.png",
    description:
      "Flexible wearable sensors have tight limits on area, power and integration density, and extracting every possible signal can cost more than classifying it. FlexAf makes feature selection part of neural-network training: learnable stochastic gates select useful measurements while a cost-aware objective accounts for the hardware area of extracting them. It is a software framework for co-optimizing the sensor's inputs and classifier in mixed-signal healthcare wearables.",
    descriptionEl:
      "Οι εύκαμπτοι φορετοί αισθητήρες έχουν αυστηρούς περιορισμούς επιφάνειας, ενέργειας και ολοκλήρωσης, ενώ η εξαγωγή όλων των πιθανών σημάτων μπορεί να κοστίζει περισσότερο από την ίδια την ταξινόμηση. Το FlexAf ενσωματώνει την επιλογή χαρακτηριστικών στην εκπαίδευση του νευρωνικού δικτύου: στοχαστικές, εκπαιδεύσιμες πύλες επιλέγουν τις χρήσιμες μετρήσεις και μια συνάρτηση κόστους λαμβάνει υπόψη την επιφάνεια υλικού που απαιτεί η εξαγωγή τους. Πρόκειται για πλαίσιο συν-βελτιστοποίησης των εισόδων του αισθητήρα και του ταξινομητή για μικτά αναλογικά και ψηφιακά συστήματα υγείας.",
    roleDescription:
      "I designed and implemented FlexAf in Python, a TensorFlow-based framework for differentiable feature selection and hardware-aware neural-network training.",
    roleDescriptionEl:
      "Σχεδίασα και υλοποίησα το FlexAf στη Python, ένα πλαίσιο βασισμένο στο TensorFlow για διαφορίσιμη επιλογή χαρακτηριστικών και εκπαίδευση νευρωνικών δικτύων με επίγνωση υλικού.",
    details:
      "The framework uses Gumbel-Sigmoid gates to make discrete feature choices trainable with gradient-based optimization. Per-feature lookup-table costs let training account for analog feature-extraction hardware instead of optimizing only the digital classifier. Learned gates can be thresholded to produce a compact feature set, with optional lottery-ticket pruning for further model reduction. The associated ICCAD work presents a broader mixed-signal feature-to-classifier co-design flow, including analog feature extractors and evaluation on healthcare benchmarks. The FlexAf repository includes the framework, example datasets and scripts for reproducing the ICCAD results.",
    detailsEl:
      "Το πλαίσιο χρησιμοποιεί πύλες Gumbel-Sigmoid, ώστε οι διακριτές επιλογές χαρακτηριστικών να μπορούν να βελτιστοποιούνται με κλίσεις. Πίνακες κόστους ανά χαρακτηριστικό επιτρέπουν στην εκπαίδευση να συνυπολογίζει το αναλογικό υλικό εξαγωγής χαρακτηριστικών και όχι μόνο τον ψηφιακό ταξινομητή. Οι πύλες μπορούν να κατωφλιωθούν για την παραγωγή ενός μικρού συνόλου εισόδων, ενώ προαιρετική αραίωση τύπου lottery ticket μειώνει περαιτέρω το μοντέλο. Η σχετική εργασία στο ICCAD παρουσιάζει ευρύτερη μικτή αναλογική-ψηφιακή ροή συν-σχεδιασμού, αναλογικούς εξαγωγείς χαρακτηριστικών και αξιολόγηση σε εφαρμογές υγείας. Το αποθετήριο FlexAf περιλαμβάνει το πλαίσιο, παραδείγματα συνόλων δεδομένων και scripts για αναπαραγωγή των αποτελεσμάτων του ICCAD.",
    citation: {
      title:
        "Feature-to-Classifier Co-Design for Mixed-Signal Smart Flexible Wearables for Healthcare at the Extreme Edge",
      url: "https://doi.org/10.1109/ICCAD66269.2025.11240680",
    },
  },
  {
    id: "mannheim-cecas",
    title: "MANNHEIM-CeCaS",
    kind: "research",
    period: "Jul 2023 - Jun 2024",
    periodEl: "Ιούλ 2023 - Ιούν 2024",
    role: "Research Associate",
    roleEl: "Ερευνητικός Συνεργάτης",
    link: "https://elektronikforschung.de/projekte/mannheim-cecas",
    image: "/images/projects/cecas/car.jpg",
    description:
      "Modern vehicles distribute functions across many electronic control units, creating growing integration and software complexity challenges. MANNHEIM-CeCaS developed a standardized, modular central car-server platform integrated with zonal vehicle architecture and designed for the safety and reliability demands of automated driving. Within the 28-partner consortium, the Chair for Embedded Systems (CES), Informatics Department, Karlsruhe Institute of Technology (KIT) focused on AI models, accelerators and workload allocation between central and edge compute.",
    descriptionEl:
      "Τα σύγχρονα οχήματα κατανέμουν τις λειτουργίες τους σε πολλές ηλεκτρονικές μονάδες ελέγχου, γεγονός που αυξάνει την πολυπλοκότητα της ολοκλήρωσης και του λογισμικού. Το MANNHEIM-CeCaS ανέπτυξε μια τυποποιημένη, αρθρωτή πλατφόρμα κεντρικού υπολογιστή οχήματος, ενσωματωμένη σε ζωνική αρχιτεκτονική και σχεδιασμένη για τις απαιτήσεις ασφάλειας και αξιοπιστίας της αυτοματοποιημένης οδήγησης. Στην κοινοπραξία των 28 εταίρων, η Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT) εστίασε σε μοντέλα τεχνητής νοημοσύνης, επιταχυντές και κατανομή εργασιών μεταξύ κεντρικού και περιφερειακού υπολογισμού.",
    details:
      "Running from December 2022 to November 2025, the project brought together 28 partners to develop a high-performance computing platform for highly automated, connected vehicles. The proposed transition from domain-based control to a zonal, redundant and highly available architecture combines central computing with capable zonal nodes, hardware/software co-design and heterogeneous, energy-efficient compute structures. My team developed sensor-side computer-vision, segmentation and detection models, explored their hardware acceleration, and worked on scheduling inference across a central vehicle server and an edge SoC.",
    detailsEl:
      "Από τον Δεκέμβριο του 2022 έως τον Νοέμβριο του 2025, το έργο ένωσε 28 εταίρους για την ανάπτυξη πλατφόρμας υπολογισμού υψηλών επιδόσεων για συνδεδεμένα και highly automated οχήματα. Η προτεινόμενη μετάβαση από την αρχιτεκτονική ανά τομέα σε ζωνική, πλεονάζουσα αρχιτεκτονική υψηλής διαθεσιμότητας συνδυάζει κεντρικό υπολογισμό με ισχυρούς ζωνικούς κόμβους, συν-σχεδιασμό υλικού/λογισμικού και ετερογενείς δομές υπολογισμού χαμηλής κατανάλωσης. Η ομάδα μου ανέπτυξε μοντέλα υπολογιστικής όρασης, τμηματοποίησης και ανίχνευσης κοντά στους αισθητήρες, διερεύνησε την επιτάχυνσή τους στο υλικό και εργάστηκε στον χρονοπρογραμματισμό συμπερασμού μεταξύ κεντρικού server οχήματος και edge SoC.",
    detailsContent: {
      en: [
        {
          type: "paragraph",
          text: "CeCaS addresses the growing compute and data demands of highly automated, connected vehicles. Its target is a flexible vehicle supercomputing platform that centrally coordinates software functions while moving from domain-based control to a zonal, redundant and highly available architecture. The project ran from December 2022 to November 2025 with 28 partners and a total budget of 88.2 million euros.",
        },
        {
          type: "image",
          src: "/images/projects/cecas/CeCaS_AP_Reise.png",
          alt: "CeCaS work-package structure across hardware, systems and technology",
        },
        {
          type: "paragraph",
          text: "The programme combines hardware/software co-design, a central car server, automotive high-performance processors, accelerators and software architecture. Heterogeneous computing structures and folded neural networks are among the approaches considered to meet high-performance requirements within tight energy budgets, while suitable packaging, interconnect and cooling support robust operation.",
        },
        {
          type: "image",
          src: "/images/projects/cecas/CeCaS_projektverlauf.png",
          alt: "CeCaS project timeline and work areas",
        },
        {
          type: "paragraph",
          text: "At the Chair for Embedded Systems (CES), Informatics Department, Karlsruhe Institute of Technology (KIT), my work focused on sensor-side vision, segmentation and detection models, accelerator co-design and scheduling multi-model inference between a central vehicle server and an edge SoC. These tasks connect local, latency-sensitive processing with the wider vehicle compute platform.",
        },
      ],
      el: [
        {
          type: "paragraph",
          text: "Το CeCaS αντιμετωπίζει τις αυξανόμενες ανάγκες υπολογισμού και διαχείρισης δεδομένων των συνδεδεμένων και highly automated οχημάτων. Στόχος είναι μια ευέλικτη πλατφόρμα υπερυπολογισμού οχήματος, η οποία συντονίζει κεντρικά τις λειτουργίες λογισμικού και μεταβαίνει από τον έλεγχο ανά τομέα σε ζωνική, πλεονάζουσα αρχιτεκτονική υψηλής διαθεσιμότητας. Το έργο υλοποιήθηκε από τον Δεκέμβριο του 2022 έως τον Νοέμβριο του 2025 με 28 εταίρους και συνολικό προϋπολογισμό 88,2 εκατομμυρίων ευρώ.",
        },
        {
          type: "image",
          src: "/images/projects/cecas/CeCaS_AP_Reise.png",
          alt: "Δομή πακέτων εργασίας του CeCaS σε υλικό, συστήματα και τεχνολογία",
        },
        {
          type: "paragraph",
          text: "Το πρόγραμμα συνδυάζει συν-σχεδιασμό υλικού και λογισμικού, κεντρικό υπολογιστή οχήματος, επεξεργαστές υψηλών επιδόσεων για αυτοκίνητα, επιταχυντές και αρχιτεκτονική λογισμικού. Εξετάζονται ετερογενείς δομές υπολογισμού και διπλωμένα νευρωνικά δίκτυα, ώστε να καλύπτονται υψηλές απαιτήσεις επίδοσης με αυστηρό ενεργειακό προϋπολογισμό, ενώ κατάλληλη συσκευασία, διασύνδεση και ψύξη υποστηρίζουν την αξιόπιστη λειτουργία.",
        },
        {
          type: "image",
          src: "/images/projects/cecas/CeCaS_projektverlauf.png",
          alt: "Χρονοδιάγραμμα και τομείς εργασίας του CeCaS",
        },
        {
          type: "paragraph",
          text: "Στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT), η εργασία μου εστίασε σε μοντέλα όρασης, τμηματοποίησης και ανίχνευσης κοντά στους αισθητήρες, στον συν-σχεδιασμό επιταχυντών και στον χρονοπρογραμματισμό συμπερασμού πολλών μοντέλων μεταξύ κεντρικού server οχήματος και edge SoC. Οι εργασίες αυτές συνδέουν την τοπική επεξεργασία χαμηλής καθυστέρησης με την ευρύτερη υπολογιστική πλατφόρμα του οχήματος.",
        },
      ],
    },
    roleDescription:
      "As a research associate at the Chair for Embedded Systems (CES), Informatics Department, Karlsruhe Institute of Technology (KIT), I contributed to sensor-side AI models, accelerator design and workload scheduling for highly automated driving. Specifically, I designed and tested a multi-accelerator system for diverse DNN workloads, including object detection and semantic segmentation.",
    roleDescriptionEl:
      "Ως ερευνητικός συνεργάτης στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT), συνέβαλα σε μοντέλα τεχνητής νοημοσύνης κοντά στους αισθητήρες, στον σχεδιασμό επιταχυντών και στον χρονοπρογραμματισμό εργασιών για highly automated οδήγηση. Συγκεκριμένα, σχεδίασα και δοκίμασα σύστημα πολλαπλών επιταχυντών για διαφορετικούς φόρτους DNN, όπως ανίχνευση αντικειμένων και σημασιολογική τμηματοποίηση.",
  },
  {
    id: "na3os",
    title: "NA³OS",
    kind: "research",
    period: "May 2024 - Oct 2025",
    periodEl: "Μάιος 2024 - Οκτ 2025",
    role: "Research Associate",
    roleEl: "Ερευνητικός Συνεργάτης",
    link: "https://ces.itec.kit.edu/",
    image: "/images/projects/naos/logo.png",
    description:
      "NA³OS explores joint neural-network and accelerator-architecture search for DNN inference on lightweight FPGAs. It combines pruning and quantization with approximate hardware and memory choices to find resource-efficient model–accelerator pairs while accounting for accuracy, energy, latency and robustness.",
    descriptionEl:
      "Το NA³OS διερευνά την από κοινού αναζήτηση νευρωνικών δικτύων και αρχιτεκτονικών επιταχυντών για συμπερασμό DNN σε ελαφριές FPGA. Συνδυάζει αραίωση και κβαντοποίηση με επιλογές προσεγγιστικού υλικού και μνήμης, αναζητώντας αποδοτικά ζεύγη μοντέλου–επιταχυντή με κριτήρια την ακρίβεια, την ενέργεια, την καθυστέρηση και την ανθεκτικότητα.",
    roleDescription:
      "I contributed to the NA³OS research programme as a research associate at the Chair for Embedded Systems (CES), Informatics Department, Karlsruhe Institute of Technology (KIT). The project proposal focuses on co-searching neural models and approximate FPGA accelerator architectures for TinyML inference.",
    roleDescriptionEl:
      "Συνέβαλα στο ερευνητικό πρόγραμμα NA³OS ως ερευνητικός συνεργάτης στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT). Η πρόταση του έργου εστιάζει στην από κοινού αναζήτηση νευρωνικών μοντέλων και προσεγγιστικών αρχιτεκτονικών επιταχυντών FPGA για συμπερασμό TinyML.",
    details:
      "The NA³OS proposal targets low-power DNN inference on lightweight FPGA devices through a co-search of the model and the accelerator that executes it. Instead of optimizing a neural network for fixed hardware, the search explores model structure and hardware configuration together, including approximation choices that affect both resource use and inference quality.",
    detailsEl:
      "Η πρόταση NA³OS στοχεύει σε συμπερασμό DNN χαμηλής ισχύος σε ελαφριές FPGA, μέσω κοινής αναζήτησης του μοντέλου και του επιταχυντή που το εκτελεί. Αντί να βελτιστοποιεί ένα νευρωνικό δίκτυο για σταθερό υλικό, η αναζήτηση εξερευνά από κοινού τη δομή του μοντέλου και τη διαμόρφωση του υλικού, συμπεριλαμβανομένων επιλογών προσέγγισης που επηρεάζουν τόσο τους πόρους όσο και την ποιότητα συμπερασμού.",
    detailsContent: {
      en: [
        {
          type: "paragraph",
          text: "NA³OS stands for Neural Approximate Accelerator-Architecture Optimization Search for DNN Inference on Lightweight FPGAs. The proposal positions approximate computing and TinyML as complementary: neural networks can tolerate some controlled error, while approximation can reduce the power and area cost of implementing inference on small FPGA devices.",
        },
        {
          type: "image",
          src: "/images/projects/naos/framework.png",
          alt: "NA3OS work areas for approximate hardware, cost modelling, DNN co-search and robustness",
        },
        {
          type: "paragraph",
          text: "The proposed workflow develops libraries of approximate hardware components and architecture templates, plus cost models for estimating accuracy, latency, energy and FPGA resource use. It then co-searches DNN pruning, quantization or neural-architecture choices with mappings to approximate accelerators. A multi-objective search is intended to identify Pareto-efficient model–accelerator pairs while keeping design-space exploration affordable through analytical or surrogate estimates and selective synthesis.",
        },
        {
          type: "paragraph",
          text: "A further work area studies the trade-off between energy reduction and robustness. The proposal considers how approximate computation and reduced memory voltage may introduce bit errors, how those errors affect different parts of a DNN, and how robustness-aware training and evaluation can help retain an accuracy target. I worked on the project as a research associate from May 2024 to October 2025.",
        },
      ],
      el: [
        {
          type: "paragraph",
          text: "Το NA³OS σημαίνει Neural Approximate Accelerator-Architecture Optimization Search for DNN Inference on Lightweight FPGAs. Η πρόταση συνδυάζει την προσεγγιστική υπολογιστική με το TinyML: τα νευρωνικά δίκτυα μπορούν να ανεχθούν ελεγχόμενο σφάλμα, ενώ η προσέγγιση μπορεί να μειώσει το κόστος ισχύος και επιφάνειας για συμπερασμό σε μικρές συσκευές FPGA.",
        },
        {
          type: "image",
          src: "/images/projects/naos/framework.png",
          alt: "Τομείς εργασίας NA³OS για προσεγγιστικό υλικό, μοντέλα κόστους, συν-αναζήτηση DNN και ανθεκτικότητα",
        },
        {
          type: "paragraph",
          text: "Η προτεινόμενη ροή αναπτύσσει βιβλιοθήκες προσεγγιστικών στοιχείων υλικού και πρότυπα αρχιτεκτονικής, μαζί με μοντέλα εκτίμησης ακρίβειας, καθυστέρησης, ενέργειας και χρήσης πόρων FPGA. Στη συνέχεια συν-αναζητά επιλογές αραίωσης, κβαντοποίησης ή αρχιτεκτονικής DNN με τη χαρτογράφησή τους σε προσεγγιστικούς επιταχυντές. Η πολυκριτηριακή αναζήτηση στοχεύει σε αποδοτικά κατά Pareto ζεύγη μοντέλου–επιταχυντή και σε οικονομική εξερεύνηση σχεδιασμού με αναλυτικές ή προσεγγιστικές εκτιμήσεις και επιλεκτική σύνθεση.",
        },
        {
          type: "paragraph",
          text: "Ένας ακόμη τομέας εργασίας μελετά τον συμβιβασμό μεταξύ μείωσης ενέργειας και ανθεκτικότητας. Η πρόταση εξετάζει πώς η προσεγγιστική εκτέλεση και η μείωση της τάσης μνήμης μπορεί να προκαλέσουν σφάλματα bit, πώς αυτά επηρεάζουν διαφορετικά τμήματα ενός DNN και πώς η εκπαίδευση και αξιολόγηση με επίγνωση ανθεκτικότητας μπορούν να διατηρήσουν τον στόχο ακρίβειας. Εργάστηκα στο έργο ως ερευνητικός συνεργάτης από τον Μάιο του 2024 έως τον Οκτώβριο του 2025.",
        },
      ],
    },
  },
  {
    id: "hetero-accel",
    title: "HeteroAccel",
    kind: "code",
    period: "Nov 2023 - Jun 2024",
    periodEl: "Νοέ 2023 - Ιούν 2024",
    role: "Head Developer",
    roleEl: "Επικεφαλής Προγραμματιστής",
    link: "https://github.com/kompalas/hetero-accel",
    image: "/images/projects/heteroaccel/system.png",
    description:
      "When a chip has to run several neural networks at once, a single accelerator design rarely suits all of them. HeteroAccel searches for a set of different accelerators and a schedule for a given multi-DNN workload, using simulated annealing on top of Timeloop-Accelergy models to minimize the energy-delay product of the entire heterogeneous system.",
    descriptionEl:
      "Όταν ένα τσιπ πρέπει να εκτελεί πολλαπλά νευρωνικά δίκτυα ταυτόχρονα, μία μόνο αρχιτεκτονική επιταχυντή σπάνια είναι κατάλληλη για όλα. Το HeteroAccel αναζητά ένα σύνολο διαφορετικών επιταχυντών και ένα χρονοπρόγραμμα για συγκεκριμένο φόρτο πολλών δικτύων, χρησιμοποιώντας simulated annealing πάνω σε μοντέλα Timeloop-Accelergy για ελαχιστοποίηση του γινόμενου ενέργειας-καθυστέρησης του ετερογενούς συστήματος.",
    roleDescription:
      "I designed and implemented HeteroAccel, a framework for co-designing accelerator architectures and DNN schedules for multi-network workloads.",
    roleDescriptionEl:
      "Σχεδίασα και υλοποίησα το HeteroAccel, ένα πλαίσιο για συν-σχεδιασμό αρχιτεκτονικών επιταχυντών και χρονοπρογραμμάτων νευρωνικών δικτύων για πολλαπλά δικτύα.",
    details:
      "A simulated-annealing search co-optimizes accelerator configurations and DNN task schedules, aiming to minimize the energy-delay product of the heterogeneous hardware system. Timeloop-Accelergy provides architecture and energy modeling; the repository includes workload and optimizer configuration, a homogeneous multi-accelerator baseline and a comparison with HDA-Q. The resulting design-space exploration reports estimated latency, energy and area for heterogeneous multi-network workloads.",
    detailsEl:
      "Η αναζήτηση με τη μέθοδο τηου simulated annealing βελτιστοποιεί τις υποψήφιες αρχιτεκτονικές επιταχυντών και τον χρονοπρογραμματισμό στρωμάτων νευρωνικών δικτύων με κριτήριο το γινόμενο ενέργειας-καθυστέρησης. Το Timeloop-Accelergy παρέχει μοντελοποίηση αρχιτεκτονικής και ενέργειας, ενώ το αποθετήριο περιλαμβάνει διαμορφώσεις φόρτων και βελτιστοποιητή, ομογενή βάση σύγκρισης και αξιολόγηση έναντι της μεθόδου HDA-Q. Η εξερεύνηση σχεδιασμού εκτιμά καθυστέρηση, ενέργεια και επιφάνεια για ετερογενείς φόρτους πολλών δικτύων.",
    citation: {
      title: "Heterogeneous Accelerator Design for Multi-DNN Workloads via Heuristic Optimization",
      url: "https://doi.org/10.1109/LES.2024.3443628",
    },
  },
  {
    id: "accross",
    title: "ACCROSS",
    kind: "research",
    period: "Jun 2022 - Jun 2023",
    periodEl: "Ιούν 2022 - Ιούν 2023",
    role: "Research Associate",
    roleEl: "Ερευνητικός Συνεργάτης",
    link: "https://gepris.dfg.de/gepris/projekt/428566201",
    image: "/images/projects/accross/logo.png",
    description:
      "Chips are designed with generous safety margins so that they keep working in the worst case, and those margins cost energy and speed. ACCROSS studies approximate computing across the whole system stack, from applications down to circuits, including reduced design margins and ways to measure the resulting error.",
    descriptionEl:
      "Τα τσιπ σχεδιάζονται με σημαντικά περιθώρια ασφάλειας ώστε να λειτουργούν στις χειρότερες περιπτώσεις και συνθήκες, και αυτά τα περιθώρια αυξάνουν την ενέργεια και μειώνουν την απόδοση. Το project ACCROSS μελετά την προσεγγιστική υπολογιστική σε όλα τα επίπεδα του υπολογιστικού συστήματος, από το επίπεδο εφαρμογών μέχρι το επίπεδο πύλης, συμπεριλαμβανομένων των μειωμένων περιθωρίων σχεδιασμού και των μεθόδων μέτρησης του αντίστοιχου σφάλματος.",
    details:
      "The DFG-funded ACCROSS collaboration studied approximation across the system stack, from application and algorithm analysis to software, architecture and circuits. It developed methods to identify approximation opportunities, combine techniques across layers, quantify efficiency and error, and monitor result quality at runtime. My work focused on reduced timing margins under circuit aging and process variation, and on abstract models for integrating approximation into machine-learning applications and hardware.",
    detailsEl:
      "Η συνεργασία που χρηματοδοτήθηκε από το DFG μελέτησε την προσεγγιστική υπολογιστική από τα μοντέλα εφαρμογών και συστημάτων έως τον σχεδιασμό κυκλωμάτων. Διερεύνησε πώς τα μειωμένα περιθώρια χρονισμού, η παρακολούθηση κατά την εκτέλεση και τα διαστρωματικά μοντέλα σφάλματος μπορούν να βελτιώσουν την αποδοτικότητα, διατηρώντας την ποιότητα της εφαρμογής σε αποδεκτά επίπεδα.",
    citation: {
      title: "Approximate Computing for ML",
      url: "https://doi.org/10.1145/3394885.3431632",
    },
    roleDescription:
      "As a research associate at the Chair for Embedded Systems (CES), Informatics Department, Karlsruhe Institute of Technology (KIT), I contributed to cross-layer approximate computing by studying aging and process-induced variability effects on gate-level netlists and digital circuits of high importance to machine learning (e.g., adders, multipliers). I explored how circuit-level approximate computing techniques can improve performance under strict quality thresholds, allowing safe operation even under 10 years aging or variability effects.",
    roleDescriptionEl:
      "Ως ερευνητικός συνεργάτης στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT), συνέβαλα στη μελέτη της προσεγγιστικής υπολογιστικής σε όλα τα επίπεδα, εξετάζοντας τις επιδράσεις της γήρανσης και της μεταβλητότητας κατασκευής σε netlists επιπέδου πύλης και ψηφιακά κυκλώματα για τη μηχανική μάθηση, όπως αθροιστές και πολλαπλασιαστές. Διερεύνησα πώς οι τεχνικές προσεγγιστικής υπολογιστικής σε επίπεδο κυκλώματος μπορούν να βελτιώσουν την απόδοση υπό αυστηρά όρια ποιότητας, επιτρέποντας ασφαλή λειτουργία ακόμη και μετά από 10 χρόνια γήρανσης ή υπό επιδράσεις μεταβλητότητας.",
    detailsContent: {
      en: [
        {
          type: "paragraph",
          text: "ACCROSS (Approximate Computing aCROss the System Stack) addresses efficiency limits caused by power constraints and reliability-driven design margins. The DFG collaboration brings together researchers at Karlsruhe Institute of Technology and the University of Stuttgart. Its proposal takes a cross-layer view: approximation may trade precision for power, energy, storage, bandwidth or performance, but the effects must be understood across applications, algorithms, software, architecture and hardware rather than evaluated in isolation.",
        },
        {
          type: "image",
          src: "/images/projects/accross/framework.png",
          alt: "ACCROSS work packages mapped across the software and hardware system stack",
        },
        {
          type: "paragraph",
          text: "The project investigates how to analyse an application's approximation potential, combine suitable methods at different layers, and quantify both efficiency gains and output error. It also develops error metrics and lightweight runtime monitoring so approximate execution can remain useful, alongside systematic studies of reduced hardware design margins and abstract models connecting hardware behaviour to software-level quality.",
        },
        {
          type: "paragraph",
          text: "The related invited paper, Approximate Computing and the Efficient Machine Learning Expedition, surveys methods across this stack, from quantization, pruning and data subsetting to variable-precision architectures, approximate memory and voltage or timing over-scaling. It discusses in-memory computing for Transformer models and printed ML classifiers as examples of how approximate methods can support very different efficiency and resource goals.",
        },
        {
          type: "paragraph",
          text: "My contribution at the Chair for Embedded Systems (CES), Informatics Department, Karlsruhe Institute of Technology (KIT) focused on circuit-level approximation under aging and process-induced variability. I investigated reduced timing margins in gate-level circuits used by machine learning, including arithmetic units, and developed abstract models for applying approximate-computing principles to AI workloads and hardware. The related paper, Approximate Computing for ML, provides a broader ML context for the project's system-stack perspective on hardware error and application quality.",
        },
      ],
      el: [
        {
          type: "paragraph",
          text: "Το ACCROSS (Approximate Computing aCROss the System Stack) αντιμετωπίζει τα όρια ενεργειακής αποδοτικότητας που προκαλούνται από τους περιορισμούς ισχύος και τα περιθώρια σχεδιασμού για αξιοπιστία. Η πρόταση του έργου DFG υιοθετεί διαστρωματική προσέγγιση: η προσέγγιση μπορεί να ανταλλάσσει ακρίβεια με ισχύ, ενέργεια, αποθήκευση, εύρος ζώνης ή απόδοση, αλλά οι επιπτώσεις πρέπει να μελετώνται συνολικά σε εφαρμογές, αλγορίθμους, λογισμικό, αρχιτεκτονική και υλικό.",
        },
        {
          type: "image",
          src: "/images/projects/accross/framework.png",
          alt: "Πακέτα εργασίας ACCROSS σε όλη τη στοίβα λογισμικού και υλικού",
        },
        {
          type: "paragraph",
          text: "Το έργο διερευνά τρόπους ανάλυσης των δυνατοτήτων προσέγγισης μιας εφαρμογής, συνδυασμού κατάλληλων μεθόδων σε διαφορετικά επίπεδα και ποσοτικοποίησης τόσο των κερδών αποδοτικότητας όσο και του σφάλματος στην έξοδο. Αναπτύσσει επίσης μετρικές σφάλματος και ελαφριά παρακολούθηση κατά την εκτέλεση, ώστε η προσεγγιστική λειτουργία να παραμένει χρήσιμη, παράλληλα με τη συστηματική μελέτη μειωμένων περιθωρίων σχεδιασμού υλικού και αφηρημένων μοντέλων που συνδέουν τη συμπεριφορά του υλικού με την ποιότητα της εφαρμογής.",
        },
        {
          type: "paragraph",
          text: "Η σχετική προσκεκλημένη εργασία, Approximate Computing and the Efficient Machine Learning Expedition, παρουσιάζει ταξινομία μεθόδων σε όλη τη στοίβα, από κβαντοποίηση, αραίωση και υποδειγματοληψία δεδομένων έως αρχιτεκτονικές μεταβλητής ακρίβειας, προσεγγιστική μνήμη και υπερκλιμάκωση τάσης ή χρονισμού. Συζητά τον υπολογισμό εντός μνήμης για μοντέλα Transformer και τους εκτυπωμένους ταξινομητές ML ως παραδείγματα διαφορετικών στόχων αποδοτικότητας και περιορισμών πόρων.",
        },
        {
          type: "paragraph",
          text: "Η συνεισφορά μου στην Έδρα Ενσωματωμένων Συστημάτων (CES), Τμήμα Πληροφορικής, Ινστιτούτο Τεχνολογίας Καρλσρούης (KIT) εστίασε στην προσέγγιση κυκλωμάτων υπό γήρανση και μεταβλητότητα κατασκευής. Μελέτησα μειωμένα περιθώρια χρονισμού σε κυκλώματα επιπέδου πυλών για μηχανική μάθηση, μεταξύ άλλων αριθμητικές μονάδες, και ανέπτυξα αφηρημένα μοντέλα για την εφαρμογή αρχών προσεγγιστικής υπολογιστικής σε φόρτους AI και στο υλικό τους. Έτσι συνδέεται το σφάλμα υλικού με την ποιότητα της εφαρμογής, σύμφωνα με τον ευρύτερο στόχο του ACCROSS.",
        },
      ],
    },
  },
  {
    id: "ax-aging-aware-netlists",
    title: "AxAgingAwareNetlists",
    kind: "code",
    period: "Sep 2021 - Apr 2022",
    periodEl: "Σεπ 2021 - Απρ 2022",
    role: "Principal Developer",
    roleEl: "Επικεφαλής Προγραμματιστής",
    link: "https://github.com/kompalas/AxAgingAwareNetlists",
    image: "/images/projects/agingnetlists/system.png",
    description:
      "Transistors age, and designers normally cover that with extra timing margin that costs energy from day one. This repository contains approximate circuit netlists evolved with a genetic algorithm to absorb aging while preserving useful circuit behavior. The netlists are written in Verilog, and derived from Synopsys Design Compiler, on zero slack and high-effort synthesis.",
    descriptionEl:
      "Τα τρανζίστορ γερνούν και οι σχεδιαστές συνήθως καλύπτουν αυτή την επίδραση με επιπλέον περιθώριο χρονισμού που αυξάνει την ενέργεια από την αρχή. Αυτό το αποθετήριο περιέχει προσεγγιστικά netlists κυκλωμάτων που παράγονται με γενετικό αλγόριθμο ώστε να αντιμετωπίζουν τη γήρανση διατηρώντας χρήσιμη συμπεριφορά. Τα netlists είναι γραμμένα σε Verilog και προέρχονται από το Synopsys Design Compiler, με σύνθεση μηδενικού περιθωρίου και υψηλής προσπάθειας.",
    roleDescription:
      "I led the team working on the AxAgingAwareNetlists project, focusing on developing approximate circuit designs that can adapt to aging effects.",
    roleDescriptionEl:
      "Οδήγησα την ομάδα που εργάστηκε στο έργο AxAgingAwareNetlists, εστιάζοντας στην ανάπτυξη προσεγγιστικών σχεδίων κυκλωμάτων που μπορούν να προσαρμόζονται στις επιδράσεις της γήρανσης.",
    details:
      "The project applies genetic-algorithm-driven design approximation to account for circuit aging effects while balancing functional error and hardware cost. The repository keeps baseline circuits alongside approximate netlists both before and after synthesis, making it possible to inspect and reproduce the generated designs. It accompanies research on automated approximation as a way to overcome aging-related degradation.",
    detailsEl:
      "Το έργο εφαρμόζει προσεγγιστικό σχεδιασμό με γενετικό αλγόριθμο, λαμβάνοντας υπόψη τη γήρανση των κυκλωμάτων και εξισορροπώντας το λειτουργικό σφάλμα με το κόστος υλικού. Το αποθετήριο διατηρεί τα αρχικά κυκλώματα αναφοράς και τα προσεγγιστικά netlists πριν και μετά τη σύνθεση, ώστε τα παραγόμενα σχέδια να μπορούν να επιθεωρηθούν και να αναπαραχθούν. Συνοδεύει την έρευνα για την αυτοματοποιημένη προσέγγιση ως τρόπο αντιμετώπισης της υποβάθμισης λόγω γήρανσης.",
    citation: {
      title: "Automated Design Approximation to Overcome Circuit Aging",
      url: "https://doi.org/10.1109/TCSI.2021.3106149",
    },
  },
  {
    id: "printed-trees",
    title: "PrintedTrees",
    kind: "code",
    period: "Dec 2021 - Mar 2022",
    periodEl: "Δεκ 2021 - Μάρ 2022",
    role: "Head Developer",
    roleEl: "Επικεφαλής Προγραμματιστής",
    link: "https://github.com/kompalas/PrintedTrees",
    image: "/images/projects/printedtrees/system.png",
    description:
      "A decision tree is about the simplest classifier you can build in hardware, a chain of comparisons, but in printed electronics every comparator counts. PrintedTrees uses NSGA-II to tune tree thresholds, reduce comparator count and generate synthesizable Verilog.",
    descriptionEl:
      "Το δέντρο αποφάσεων είναι από τους απλούστερους ταξινομητές υλικού, μια ακολουθία συγκρίσεων, αλλά στα εκτυπωμένα ηλεκτρονικά κάθε συγκριτής μετράει. Το PrintedTrees χρησιμοποιεί NSGA-II για ρύθμιση των ορίων του δέντρου, μείωση του αριθμού συγκριτών και παραγωγή συνθέσιμου Verilog.",
    roleDescription:
      "I designed and implemented PrintedTrees, a framework for evolving decision trees for printed electronics with a focus on minimizing comparator count while maintaining classification accuracy.",
    roleDescriptionEl:
      "Σχεδίασα και υλοποίησα το PrintedTrees, ένα πλαίσιο για την παραγωγή δέντρων αποφάσεων για εκτυπωμένα ηλεκτρονικά με έμφαση στη μείωση του αριθμού συγκριτών διατηρώντας την ακρίβεια ταξινόμησης.",
    details:
      "PrintedTrees applies multi-objective NSGA-II search to balance classification accuracy against comparator count, a key driver of area in printed decision logic. It uses an EGFET printed-electronics design kit and generates synthesizable Verilog for the selected candidate trees. The work explores how approximate threshold choices can make ML classifiers feasible in tiny, low-power printed circuits.",
    detailsEl:
      "Το PrintedTrees χρησιμοποιεί πολυκριτηριακή αναζήτηση NSGA-II για να εξισορροπεί την ακρίβεια ταξινόμησης με τον αριθμό συγκριτών, βασικό παράγοντα της επιφάνειας στη λογική δέντρων αποφάσεων. Αξιοποιεί πακέτο σχεδιασμού εκτυπωμένων ηλεκτρονικών EGFET και παράγει συνθέσιμο Verilog για τα επιλεγμένα δέντρα. Η εργασία εξετάζει πώς η προσεγγιστική επιλογή ορίων μπορεί να καταστήσει εφικτούς ταξινομητές σε μικροσκοπικά κυκλώματα χαμηλής ισχύος.",
    citation: {
      title:
        "Approximate Decision Trees for Machine Learning Classification on Tiny Printed Circuits",
      url: "https://doi.org/10.1109/ISQED54688.2022.9806213",
    },
  },
  {
    id: "axcarbon",
    title: "AxCarbon",
    kind: "code",
    period: "Jan 2024 - May 2024",
    periodEl: "Ιαν 2024 - Μάιος 2024",
    role: "Head Developer",
    roleEl: "Επικεφαλής Προγραμματιστής",
    link: "https://github.com/kompalas/axcarbon",
    image: "/images/projects/axcarbon/system.png",
    description:
      "DNN accelerators have an environmental cost as well as a performance and energy cost. AxCarbon explores approximate arithmetic hardware as a way to reduce accelerator footprint: it evolves pruned multipliers, adders and multiply-accumulate units, then evaluates their effect on hardware cost and model quality. The project connects gate-level approximation with carbon-aware accelerator design.",
    descriptionEl:
      "Οι επιταχυντές νευρωνικών δικτύων έχουν περιβαλλοντικό αποτύπωμα, πέρα από το κόστος επίδοσης και ενέργειας. Το AxCarbon διερευνά το προσεγγιστικό αριθμητικό υλικό ως τρόπο μείωσης του αποτυπώματος των επιταχυντών: παράγει μέσω γενετικής αναζήτησης αραιωμένους πολλαπλασιαστές, αθροιστές και μονάδες πολλαπλασιασμού-συσσώρευσης και αξιολογεί την επίδρασή τους στο κόστος υλικού και στην ποιότητα του μοντέλου. Το έργο συνδέει την προσέγγιση σε επίπεδο πυλών με τον σχεδιασμό επιταχυντών που λαμβάνει υπόψη τις εκπομπές άνθρακα.",
    roleDescription:
      "I designed and implemented AxCarbon, a framework for evolving approximate arithmetic circuits and evaluating their trade-offs in power, area, performance and accuracy.",
    roleDescriptionEl:
      "Σχεδίασα και υλοποίησα το AxCarbon, ένα πλαίσιο για την παραγωγή προσεγγιστικών αριθμητικών κυκλωμάτων και την αξιολόγηση των ανταγωνισμών τους σε ισχύ, επιφάνεια, απόδοση και ακρίβεια.",
    details:
      "The research uses gate-level pruning and precision scaling to generate area-aware approximate multipliers, then applies genetic optimization to the accelerator design. Its objective is the Carbon Delay Product (CDP), combining embodied-carbon concerns with performance, subject to accuracy and performance requirements. It is adaptive for diverse arithmetics, such as FP32/16, INT32/16/8 and bfloat8. The associated DATE 2025 late-breaking-results paper reports the approach and its evaluation.",
    detailsEl:
      "Η έρευνα χρησιμοποιεί αφαίρεση πυλών και κλιμάκωση ακρίβειας για την παραγωγή προσεγγιστικών πολλαπλασιαστών μικρής επιφάνειας και στη συνέχεια βελτιστοποιεί τον σχεδιασμό επιταχυντή με γενετικό αλγόριθμο. Κριτήριο είναι το γινόμενο καθυστέρησης-άνθρακα (Carbon Delay Product, CDP), συνδυάζοντας το ενσωματωμένο ανθρακικό αποτύπωμα με την επίδοση, υπό περιορισμούς ακρίβειας και χρόνου εκτέλεσης. Ενσωματώνει ποικίλες επιλογές για αριθμητική αναπαράσταση, όπως FP32/16, INT32/16/8 και bfloat8. Η σχετική εργασία σύντομων αποτελεσμάτων στο DATE 2025 παρουσιάζει τη μέθοδο και την αξιολόγησή της.",
    citation: {
      title: "Leveraging Approximate Computing for Carbon-Aware DNN Accelerators",
      url: "https://doi.org/10.23919/DATE64628.2025.10993191",
    },
  },
  {
    id: "floating-point-mac",
    title: "Floating-point MAC",
    kind: "code",
    period: "Sep 2023 - Dec 2023",
    periodEl: "Σεπ 2023 - Δεκ 2023",
    role: "Head Developer",
    roleEl: "Επικεφαλής Προγραμματιστής",
    link: "https://github.com/kompalas/floating-point-MAC",
    image: "/images/projects/fpmac/system.png",
    description:
      "This project implements a floating-point multiply-accumulate (MAC) unit in Verilog and explores how approximate mantissa multipliers affect the hardware cost of arithmetic-intensive workloads. It includes the synthesizable design and evaluation assets, connecting approximate arithmetic blocks to the energy constraints faced by machine-learning accelerators and federated-learning devices.",
    descriptionEl:
      "Το έργο υλοποιεί σε Verilog μια μονάδα πολλαπλασιασμού-συσσώρευσης κινητής υποδιαστολής (MAC) και εξετάζει πώς οι προσεγγιστικοί πολλαπλασιαστές μαντίσσας επηρεάζουν το κόστος υλικού σε υπολογισμούς με πολλές αριθμητικές πράξεις. Περιλαμβάνει συνθέσιμη σχεδίαση και υλικό αξιολόγησης, συνδέοντας την προσεγγιστική αριθμητική με τους ενεργειακούς περιορισμούς επιταχυντών μηχανικής μάθησης και συσκευών ομοσπονδιακής μάθησης.",
    roleDescription:
      "I designed and implemented the floating-point MAC unit, focusing on integrating approximate computing techniques to reduce power consumption and area.",
    roleDescriptionEl:
      "Σχεδίασα και υλοποίησα τη μονάδα πολλαπλασιασμού-συσσώρευσης κινητής υποδιαστολής, εστιάζοντας στην ενσωμάτωση τεχνικών προσεγγιστικής υπολογιστικής για μείωση της κατανάλωσης ισχύος και του χώρου.",
    details:
      "The implementation compares MBM and Mitchell logarithmic mantissa multipliers in complete MAC configurations, rather than evaluating the multiplier in isolation. The repository includes HDL, synthesized netlists and scripts/results for comparing area, power and delay. The related federated-learning research uses compressed arithmetic formats and approximate DNN accelerators with a hardware-aware energy model that accounts for memory-access costs; the paper reports up to a fourfold reduction in energy requirements while maintaining higher accuracy.",
    detailsEl:
      "Η υλοποίηση συγκρίνει τους λογαριθμικούς προσεγγιστικούς πολλαπλασιαστές μαντίσσας MBM και Mitchell σε πλήρεις διαμορφώσεις MAC και όχι απομονωμένα. Το αποθετήριο περιλαμβάνει HDL, συνθεμένα netlists και scripts/αποτελέσματα για σύγκριση επιφάνειας, ισχύος και καθυστέρησης. Η σχετική έρευνα στην ομοσπονδιακή μάθηση χρησιμοποιεί συμπιεσμένες αριθμητικές μορφές και προσεγγιστικούς επιταχυντές DNN με μοντέλο ενέργειας που λαμβάνει υπόψη τις προσπελάσεις μνήμης· η εργασία αναφέρει έως και τετραπλάσια μείωση των ενεργειακών απαιτήσεων με διατήρηση υψηλότερης ακρίβειας.",
    citation: {
      title: "Energy-Aware Heterogeneous Federated Learning via Approximate DNN Accelerators",
      url: "https://doi.org/10.1109/TCAD.2024.3509793",
    },
  },
  {
    id: "smartbeeing",
    title: "SMARTBEEing",
    kind: "research",
    period: "May 2021 - Dec 2021",
    periodEl: "Μάιος 2021 - Δεκ 2021",
    role: "Junior Researcher",
    roleEl: "Νεότερος Ερευνητής",
    link: "https://smartbeeing.web.auth.gr/",
    image: "/images/projects/smartbeeing/main.png",
    description:
      "A colony's condition is not always visible during a brief hive inspection. SMARTBEEing develops a low-cost monitoring platform that combines hive sounds with measurements such as temperature and weight, using data-driven models to alert beekeepers to emerging stress and changes in colony behaviour. I developed a digital signal-processing algorithm for acoustic analysis on an embedded co-processor.",
    descriptionEl:
      "Η κατάσταση ενός μελισσιού δεν είναι πάντα εμφανής κατά τη σύντομη επιθεώρηση της κυψέλης. Το SMARTBEEing αναπτύσσει μια οικονομική πλατφόρμα παρακολούθησης που συνδυάζει τους ήχους της κυψέλης με μετρήσεις όπως η θερμοκρασία και το βάρος, αξιοποιώντας μοντέλα δεδομένων για την έγκαιρη ειδοποίηση των μελισσοκόμων σχετικά με παράγοντες καταπόνησης και αλλαγές στη συμπεριφορά της αποικίας. Ανέπτυξα αλγόριθμο ψηφιακής επεξεργασίας σήματος για την ακουστική ανάλυση σε ενσωματωμένο συνεπεξεργαστή.",
    roleDescription:
      "I developed a DSP algorithm for hive sound running on an embedded co-processor, enabling early detection of stress factors in beehives.",
    roleDescriptionEl:
      "Ανάπτυξα έναν αλγόριθμο DSP για τον ήχο της κυψέλης σε ενσωματωμένο συνεπεξεργαστή, επιτρέποντας την έγκαιρη ανίχνευση παραγόντων στρες στις κυψέλες.",
    details:
      "SMARTBEEing studies honey-bee behaviour and colony welfare to support more sustainable beekeeping and improve production. The platform is designed for field deployment: it records hive sounds and combines them with sensor measurements, then uses predictive models to provide timely warnings about events such as swarming, queen loss, food depletion and disease. The aim is to help beekeepers act before problems become visible during routine inspection. The project was developed with the Laboratory of Apiculture and Sericulture, Physics Department, Aristotle University of Thessaloniki (AUTH).",
    detailsEl:
      "Το SMARTBEEing μελετά τη συμπεριφορά των μελισσών και την ευημερία της αποικίας, με στόχο τη βιώσιμη μελισσοκομία και τη βελτίωση της παραγωγής. Η πλατφόρμα σχεδιάζεται για χρήση στο πεδίο: καταγράφει ήχους της κυψέλης, τους συνδυάζει με μετρήσεις αισθητήρων και αξιοποιεί μοντέλα πρόβλεψης για έγκαιρες ειδοποιήσεις σχετικά με σμηνουργία, απώλεια βασίλισσας, εξάντληση τροφών και ασθένειες. Στόχος είναι να βοηθήσει τους μελισσοκόμους να δράσουν πριν τα προβλήματα γίνουν εμφανή σε έναν τακτικό έλεγχο. Το έργο υλοποιήθηκε με το Εργαστήριο Μελισσοκομίας και Σηροτροφίας του Τμήματος Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH).",
    detailsContent: {
      en: [
        {
          type: "paragraph",
          text: "SMARTBEEing is a research project of the Laboratory of Apiculture and Sericulture at the Physics Department, Aristotle University of Thessaloniki (AUTH). It studies bee-colony behaviour and living conditions, with the goal of supporting better-informed management and improving beekeeping performance through information and communication technologies.",
        },
        {
          type: "image",
          src: "/images/projects/smartbeeing/system.png",
          alt: "Sensor modules installed inside a monitored beehive",
        },
        {
          type: "paragraph",
          text: "The platform is piloted in the field and collects acoustic observations of the colony. Predictive models use these signals to help provide early warnings of conditions that affect colony behaviour and the quality of bee products, including impending swarming, queen loss, food consumption and disease. Combining sound with complementary hive measurements is intended to give beekeepers useful information between manual inspections.",
        },
        {
          type: "image",
          src: "/images/projects/smartbeeing/desk_showcase.jpg",
          alt: "SMARTBEEing project demonstration display",
        },
        {
          type: "paragraph",
          text: "My contribution was the development of a digital signal-processing algorithm for analysing hive audio on an embedded co-processor, bringing acoustic monitoring into a resource-constrained field platform.",
        },
      ],
      el: [
        {
          type: "paragraph",
          text: "Το SMARTBEEing είναι ερευνητικό έργο του Εργαστηρίου Μελισσοκομίας και Σηροτροφίας, στο Τμήμα Φυσικής, Αριστοτέλειο Πανεπιστήμιο Θεσσαλονίκης (AUTH). Μελετά τη συμπεριφορά των μελισσοσμηνών και τις συνθήκες διαβίωσής τους, με στόχο την τεκμηριωμένη διαχείριση και τη βελτίωση της απόδοσης στη μελισσοκομία μέσω τεχνολογιών πληροφορίας και επικοινωνίας.",
        },
        {
          type: "image",
          src: "/images/projects/smartbeeing/system.png",
          alt: "Μονάδες αισθητήρων εγκατεστημένες σε κυψέλη παρακολούθησης",
        },
        {
          type: "paragraph",
          text: "Η πλατφόρμα δοκιμάζεται στο πεδίο και συλλέγει ακουστικές παρατηρήσεις της αποικίας. Τα μοντέλα πρόβλεψης αξιοποιούν αυτά τα σήματα για έγκαιρη ειδοποίηση σχετικά με καταστάσεις που επηρεάζουν τη συμπεριφορά του μελισσιού και την ποιότητα των προϊόντων, όπως επικείμενη σμηνουργία, απώλεια βασίλισσας, κατανάλωση τροφών και ασθένειες. Ο συνδυασμός ήχου με συμπληρωματικές μετρήσεις της κυψέλης στοχεύει στην παροχή χρήσιμης πληροφορίας ανάμεσα στις χειροκίνητες επιθεωρήσεις.",
        },
        {
          type: "image",
          src: "/images/projects/smartbeeing/desk_showcase.jpg",
          alt: "Εκθεσιακή παρουσίαση του έργου SMARTBEEing",
        },
        {
          type: "paragraph",
          text: "Η συνεισφορά μου ήταν η ανάπτυξη αλγορίθμου ψηφιακής επεξεργασίας σήματος για την ανάλυση ήχου της κυψέλης σε ενσωματωμένο συνεπεξεργαστή, εντάσσοντας την ακουστική παρακολούθηση σε πλατφόρμα πεδίου με περιορισμένους πόρους.",
        },
      ],
    },
  },
  {
    id: "ice",
    title: "ICE: Innovative Cultural Experience",
    kind: "research",
    period: "Feb 2019 - Apr 2021",
    periodEl: "Φεβ 2019 - Απρ 2021",
    role: "Junior Researcher",
    roleEl: "Νεότερος Ερευνητής",
    link: "https://ice.web.auth.gr/",
    image: "/images/projects/ice/logo.png",
    description:
      "ICE (Innovative Cultural Experience) brings cultural heritage into interactive, technology-enhanced displays. Its system combines augmented-reality content, immersive 360-degree video and audio with transparent interactive displays; a complementary low-cost IoT platform tracks anonymous visitor flows in museums. I contributed to neural-network applications for the AR experience and to system-specification analysis.",
    descriptionEl:
      "Το ICE (Innovative Cultural Experience) μετατρέπει την παρουσίαση της πολιτιστικής κληρονομιάς σε διαδραστική, τεχνολογικά εμπλουτισμένη εμπειρία. Το σύστημα συνδυάζει περιεχόμενο επαυξημένης πραγματικότητας, καθηλωτικό βίντεο 360° και ήχο με διαφανείς διαδραστικές οθόνες, ενώ μια συμπληρωματική οικονομική πλατφόρμα IoT καταγράφει ανώνυμα τη ροή επισκεπτών σε μουσεία. Συνέβαλα στις εφαρμογές νευρωνικών δικτύων για την εμπειρία AR και στην ανάλυση προδιαγραφών του συστήματος.",
    roleDescription:
      "I worked on preprocessing data for neural network training and inference, geared towards AR applications and specification analysis, contributing to the development of an innovative cultural experience platform.",
    roleDescriptionEl:
      "Εργάστηκα σε προ-επεξεργασία δεδομένων για εκπαίδευση και εκτέλεση νευρωνικών δικτύων για τις εφαρμογές AR και στην ανάλυση προδιαγραφών, συμβάλλοντας στην ανάπτυξη μιας καινοτόμου πλατφόρμας πολιτιστικής εμπειρίας.",
    details:
      "The project combined contributions from computing, education and the humanities to make local cultural sites and collections accessible through digital storytelling and augmented reality. The dissemination programme reports a low-cost IoT system for real-time, anonymous visitor-flow tracking at museums, alongside the cultural-experience platform and educational applications.",
    detailsEl:
      "Το έργο συνδύασε συνεισφορές από την πληροφορική, την εκπαίδευση και τις ανθρωπιστικές επιστήμες, ώστε οι τοπικοί πολιτιστικοί χώροι και οι συλλογές να γίνουν προσβάσιμα μέσω ψηφιακής αφήγησης και επαυξημένης πραγματικότητας. Οι δράσεις διάχυσης καταγράφουν οικονομικό σύστημα IoT για ανώνυμη παρακολούθηση της ροής επισκεπτών σε πραγματικό χρόνο, καθώς και την πλατφόρμα πολιτιστικής εμπειρίας και εκπαιδευτικές εφαρμογές.",
    detailsContent: {
      en: [
        {
          type: "paragraph",
          text: "ICE (Innovative Cultural Experience) creates interactive ways to explore cultural heritage. The experience combines augmented-reality content with immersive 360-degree video and audio, presented through transparent, touch-enabled displays that can connect visitors with exhibits and digital stories.",
        },
        {
          type: "image",
          src: "/images/projects/ice/ice_box.png",
          alt: "ICE transparent interactive display concept with 360-degree camera and exhibit",
        },
        {
          type: "paragraph",
          text: "The display concept integrates a 360-degree camera, internal lighting, a transparent LCD surface, exhibit content and motion sensing. Alongside the visitor experience, the project developed an affordable IoT platform for anonymous, real-time visitor-flow measurement in museums, as well as educational applications for cultural settings.",
        },
        {
          type: "image",
          src: "/images/projects/ice/ice_box-1.png",
          alt: "Interactive ICE display showing digital cultural content and visitor information",
        },
        {
          type: "paragraph",
          text: "My work focused on neural-network training and inference data preparation for the augmented-reality applications, together with system-specification analysis for the platform.",
        },
      ],
      el: [
        {
          type: "paragraph",
          text: "Το ICE (Innovative Cultural Experience) δημιουργεί διαδραστικούς τρόπους εξερεύνησης της πολιτιστικής κληρονομιάς. Η εμπειρία συνδυάζει περιεχόμενο επαυξημένης πραγματικότητας με καθηλωτικό βίντεο και ήχο 360°, τα οποία παρουσιάζονται μέσω διαφανών διαδραστικών οθονών αφής που συνδέουν τους επισκέπτες με εκθέματα και ψηφιακές αφηγήσεις.",
        },
        {
          type: "image",
          src: "/images/projects/ice/ice_box.png",
          alt: "Σχεδιασμός διαφανούς διαδραστικής οθόνης ICE με κάμερα 360° και έκθεμα",
        },
        {
          type: "paragraph",
          text: "Η ιδέα της οθόνης ενσωματώνει κάμερα 360°, εσωτερικό φωτισμό, διαφανή επιφάνεια LCD, περιεχόμενο εκθεμάτων και αισθητήρα κίνησης. Παράλληλα με την εμπειρία των επισκεπτών, το έργο ανέπτυξε οικονομική πλατφόρμα IoT για ανώνυμη μέτρηση της ροής επισκεπτών σε πραγματικό χρόνο σε μουσεία, καθώς και εκπαιδευτικές εφαρμογές για πολιτιστικούς χώρους.",
        },
        {
          type: "image",
          src: "/images/projects/ice/ice_box-1.png",
          alt: "Διαδραστική οθόνη ICE με ψηφιακό πολιτιστικό περιεχόμενο και πληροφορίες επισκεπτών",
        },
        {
          type: "paragraph",
          text: "Η εργασία μου εστίασε στην προετοιμασία δεδομένων για εκπαίδευση και εκτέλεση νευρωνικών δικτύων στις εφαρμογές επαυξημένης πραγματικότητας, καθώς και στην ανάλυση προδιαγραφών της πλατφόρμας.",
        },
      ],
    },
  },
  {
    id: "safeschools",
    title: "SafeSchools",
    kind: "research",
    period: "Feb 2019 - Apr 2021",
    periodEl: "Φεβ 2019 - Απρ 2021",
    role: "Junior Researcher",
    roleEl: "Νεότερος Ερευνητής",
    link: "https://www.safeschools.gr/",
    image: "/images/projects/safeschools/logo.png",
    description:
      "SafeSchools is an earthquake early-warning system for school buildings. It warns schools shortly before strong shaking arrives and estimates damage risk from building age, structure and site conditions. I developed its DSP-based data collection and preprocessing algorithms.",
    descriptionEl:
      "Το SafeSchools είναι σύστημα έγκαιρης προειδοποίησης σεισμού για σχολικά κτίρια. Προειδοποιεί σύντομα πριν την έντονη κίνηση και εκτιμά τον κίνδυνο ζημιάς με βάση την ηλικία, την κατασκευή και τις εδαφικές συνθήκες του κτιρίου. Ανέπτυξα τους αλγόριθμους DSP συλλογής και προεπεξεργασίας δεδομένων.",
    roleDescription:
      "I developed the DSP-based data collection and preprocessing algorithms for SafeSchools, contributing to the early-warning system for school buildings.",
    roleDescriptionEl:
      "Ανέπτυξα τους αλγόριθμους DSP συλλογής και προεπεξεργασίας δεδομένων για το SafeSchools, συμβάλλοντας στο σύστημα έγκαιρης προειδοποίησης για σχολικά κτίρια.",
    details:
      "The project combines real-time sensor measurements with information about a building's age, structural characteristics and local conditions. Signal-processing pipelines prepare sensor data for rapid assessment and warning, and the system was piloted in three Thessaloniki schools.",
    detailsEl:
      "Το έργο συνδυάζει μετρήσεις αισθητήρων σε πραγματικό χρόνο με πληροφορίες για την ηλικία, τα δομικά χαρακτηριστικά και τις τοπικές συνθήκες ενός κτιρίου. Οι ροές επεξεργασίας σήματος προετοιμάζουν τα δεδομένα για ταχεία αξιολόγηση και προειδοποίηση, ενώ το σύστημα δοκιμάστηκε πιλοτικά σε τρία σχολεία της Θεσσαλονίκης.",
    detailsContent: {
      en: [
        {
          type: "paragraph",
          text: "SafeSchools combines real-time measurements from sensors installed in school buildings with information about each building's age, structural characteristics and local conditions.",
        },
        {
          type: "image",
          src: "/images/projects/safeschools/system.png",
          alt: "Diagram of the SafeSchools system architecture",
        },
        {
          type: "paragraph",
          text: "The system processes these signals to assess seismic activity and issue warnings shortly before strong shaking reaches the site.",
        },
        {
          type: "image",
          src: "/images/projects/safeschools/system_3d.jpg",
          alt: "Three-dimensional model of the SafeSchools system",
        },
        {
          type: "paragraph",
          text: "Signal-processing pipelines prepare sensor data for rapid assessment and warning. The system was piloted in three Thessaloniki schools.",
        },
      ],
      el: [
        {
          type: "paragraph",
          text: "Το SafeSchools συνδυάζει μετρήσεις σε πραγματικό χρόνο από αισθητήρες εγκατεστημένους σε σχολικά κτίρια με πληροφορίες για την ηλικία, τα δομικά χαρακτηριστικά και τις τοπικές συνθήκες κάθε κτιρίου.",
        },
        {
          type: "image",
          src: "/images/projects/safeschools/system.png",
          alt: "Διάγραμμα της αρχιτεκτονικής του συστήματος SafeSchools",
        },
        {
          type: "paragraph",
          text: "Το σύστημα επεξεργάζεται αυτά τα σήματα για να αξιολογήσει τη σεισμική δραστηριότητα και να εκδώσει προειδοποιήσεις λίγο πριν φτάσει η ισχυρή δόνηση στο σημείο.",
        },
        {
          type: "image",
          src: "/images/projects/safeschools/system_3d.jpg",
          alt: "Τρισδιάστατο μοντέλο του συστήματος SafeSchools",
        },
        {
          type: "paragraph",
          text: "Οι ροές επεξεργασίας σήματος προετοιμάζουν τα δεδομένα των αισθητήρων για ταχεία αξιολόγηση και προειδοποίηση. Το σύστημα δοκιμάστηκε πιλοτικά σε τρία σχολεία της Θεσσαλονίκης.",
        },
      ],
    },
  },
];

export function getProjects(): Project[] {
  return projects;
}
