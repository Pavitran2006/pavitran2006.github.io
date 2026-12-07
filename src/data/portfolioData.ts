export interface ArchitectureStage {
  id: string;
  step: string;
  label: string;
  tech: string;
  summary: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  kind: "internship" | "academic";
  title: string;
  subtitlePrefix: string;
  shortDesc: string;
  category: "AI & NLP" | "Cybersecurity & Data" | "Full-Stack & IoT";
  theme: "sunset" | "obsidian" | "cobalt";
  role: string;
  timeframe: string;
  organization: string;
  techStack: string[];
  overview: string;
  problemStatement: string;
  engineeringApproach: string[];
  architectureStages: ArchitectureStage[];
  highlights: string[];
  outcomes: string[];
}

export interface JournalEntry {
  id: string;
  title: string;
  tag: string;
  date: string;
  readTime: string;
  excerpt: string;
  accentColor: string;
  sections: {
    heading: string;
    body: string[];
  }[];
  keyTakeaways: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  accent: string;
  skills: {
    name: string;
    context: string;
  }[];
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  badge?: string;
  category: string;
  description: string;
  accentColor: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Pavitran N",
    overline: "HI, I'M A CSE STUDENT & SOFTWARE BUILDER,",
    tagline:
      "A Computer Science & Engineering student, building intelligent software, AI pipelines, and secure systems with a spark of precision.",
    experienceHeadline: "AI Intern experience at",
    email: "pavitrananand@gmail.com",
    phone: "+91 9342485699",
    location: "Erode, Tamil Nadu, India",
    linkedinUrl: "https://www.linkedin.com/in/pavitranand",
    linkedinHandle: "linkedin.com/in/pavitranand",
    githubUrl: "https://github.com/pavitran2006",
    githubHandle: "github.com/pavitran2006",
    resumePdfPath: "/Pavitran_N_Resume.pdf",
    portraitPath: "/pavitran-portrait.jpg",
    summary:
      "Computer Science and Engineering student with knowledge of Java, SQL, Object-Oriented Programming, and Database Management. Hands-on experience in academic projects involving software development, AI, and cybersecurity. Seeking an entry-level Software Developer role to apply programming and problem-solving skills while gaining practical industry experience.",
    languages: ["Tamil", "English", "Hindi", "Sanskrit"],
    availabilityStatus: "Open to Software Developer Roles & Internships",
  },

  brandMarks: [
    { name: "Infosys Springboard", role: "AI Intern" },
    { name: "AWS Educate", role: "Cloud 101" },
    { name: "Google · Kaggle", role: "AI Agents" },
    { name: "NPTEL", role: "Elite Badge" },
  ],

  caseStudies: [
    {
      id: "finance-insight-ner",
      slug: "finance-insight-ner",
      kind: "internship",
      title: "Finance Insight NER",
      subtitlePrefix: "Infosys Springboard 6.0 · AI Intern, Nov 25' – Jan 26'",
      shortDesc:
        "Built an NLP named entity recognition model to extract revenue and key financial metrics from large unstructured corporate reports.",
      category: "AI & NLP",
      theme: "sunset",
      role: "AI Intern",
      timeframe: "Nov 2025 – Jan 2026",
      organization: "Infosys Springboard 6.0",
      techStack: [
        "NLP",
        "Named Entity Recognition (NER)",
        "Financial Dataset Processing",
        "Unstructured Text Extraction",
        "Python / FastAPI Ready",
      ],
      overview:
        "During my AI Internship at Infosys Springboard 6.0, I designed and developed a Finance Insight NER (Named Entity Recognition) model powered by Natural Language Processing. The goal was to transform dense, large-scale company financial reports into clean, structured records of revenue figures and core business metrics.",
      problemStatement:
        "Corporate financial filings and annual reports pack high-value metrics inside multi-page narrative prose, inconsistent formatting, and nested tables. Manual review does not scale across large datasets, and brittle keyword matching fails when fiscal figures are phrased differently across companies.",
      engineeringApproach: [
        "Ingested and cleaned large company financial report datasets to normalize noise, whitespace artifacts, and mixed formatting in raw unstructured text.",
        "Designed an NLP-driven Named Entity Recognition workflow focused specifically on domain entities such as company revenue figures, reporting periods, and key business performance indicators.",
        "Processed and analyzed annotated financial datasets to map extracted spans into structured representations suitable for downstream financial analysis and querying.",
        "Validated extraction quality across varied report snippets so unstructured financial paragraphs consistently resolve into clean metric summaries.",
      ],
      architectureStages: [
        {
          id: "ingest",
          step: "01",
          label: "Raw Financial Reports",
          tech: "Unstructured Text Corpus",
          summary:
            "Large company financial disclosures and earnings narratives ingested as raw unstructured text documents.",
        },
        {
          id: "preprocess",
          step: "02",
          label: "Dataset Processing",
          tech: "Tokenization & Normalization",
          summary:
            "Financial text cleaning, sentence segmentation, and corpus preparation across diverse business reporting formats.",
        },
        {
          id: "ner",
          step: "03",
          label: "Finance Insight NER",
          tech: "NLP Entity Extraction",
          summary:
            "Named Entity Recognition model detects revenue figures, monetary values, organizations, and business metrics.",
        },
        {
          id: "structure",
          step: "04",
          label: "Structured Output",
          tech: "Key Business Metrics",
          summary:
            "Extracted entities are structured and categorized so revenue and performance indicators can be analyzed reliably.",
        },
      ],
      highlights: [
        "Developed a domain-focused Finance Insight NER model tailored to corporate financial terminology.",
        "Processed and analyzed financial datasets to surface structured business metrics from unstructured text.",
        "Built end-to-end practical understanding of NLP pipelines during a structured industry internship program.",
      ],
      outcomes: [
        "Automated extraction of revenue and core financial entities from dense company financial reports.",
        "Structured unstructured narrative text into clean, analyzable business metric records.",
      ],
    },
    {
      id: "ueba-security-system",
      slug: "ueba-security-system",
      kind: "academic",
      title: "UEBA Security Monitor",
      subtitlePrefix: "Academic Project · Blockchain & Cybersecurity",
      shortDesc:
        "Built a real-time User and Entity Behavior Analytics platform with Isolation Forest, Autoencoders, Kafka, Elasticsearch, and Java.",
      category: "Cybersecurity & Data",
      theme: "obsidian",
      role: "Full-Stack & ML Architecture",
      timeframe: "B.E. CSE Academic Project",
      organization: "V.S.B Engineering College · Cybersecurity Track",
      techStack: [
        "Java",
        "React.js",
        "Tailwind CSS",
        "Isolation Forest",
        "Autoencoders",
        "Apache Kafka",
        "Elasticsearch",
        "Redis",
        "PostgreSQL",
        "Logstash / Fluentd",
      ],
      overview:
        "A comprehensive User and Entity Behavior Analytics (UEBA) system built for monitoring user activity across systems and detecting subtle security threats. By combining real-time log streaming with dual machine learning anomaly detectors and multi-tier persistence, the system scores behavioral risk dynamically.",
      problemStatement:
        "Traditional rule-based security monitors catch only known threat signatures while missing insider threats, credential misuse, and abnormal entity behavior that evolves over time. High-volume activity logs also require low-latency streaming and caching to keep risk scoring responsive.",
      engineeringApproach: [
        "Built log collection and event streaming using Logstash/Fluentd feeding into Apache Kafka topics for decoupled, high-throughput telemetry ingestion.",
        "Implemented dual anomaly detection models: Isolation Forest to isolate statistical outliers in sparse feature space, paired with Autoencoders to capture reconstruction error on non-linear user behavior sequences.",
        "Designed a hybrid storage and risk-scoring layer combining Redis for low-latency risk lookup, Elasticsearch for fast full-text log search, and PostgreSQL for structured audit persistence.",
        "Developed a Java backend integrated with a responsive React.js and Tailwind CSS monitoring dashboard for inspecting user activity timelines and entity risk alerts.",
      ],
      architectureStages: [
        {
          id: "telemetry",
          step: "01",
          label: "Log Collection",
          tech: "Logstash / Fluentd",
          summary:
            "Captures user sessions, authentication events, and entity activity logs across monitored endpoints.",
        },
        {
          id: "stream",
          step: "02",
          label: "Event Streaming",
          tech: "Apache Kafka",
          summary:
            "Buffers and streams real-time user activity events reliably to downstream scoring and indexing consumers.",
        },
        {
          id: "ml",
          step: "03",
          label: "ML Anomaly Engine",
          tech: "Isolation Forest & Autoencoders",
          summary:
            "Scores deviations against learned behavioral baselines to flag anomalous user and entity activity.",
        },
        {
          id: "data",
          step: "04",
          label: "Risk Scoring Store",
          tech: "Redis · Elasticsearch · PostgreSQL",
          summary:
            "Redis caches active risk scores, Elasticsearch indexes searchable event logs, and PostgreSQL stores structured records.",
        },
        {
          id: "ui",
          step: "05",
          label: "Monitoring Console",
          tech: "Java + React.js + Tailwind CSS",
          summary:
            "Java backend services expose risk insights to a clean React.js and Tailwind CSS security monitoring dashboard.",
        },
      ],
      highlights: [
        "Combined unsupervised ML (Isolation Forest + Autoencoders) instead of relying solely on static threshold rules.",
        "Architected a production-inspired streaming stack with Kafka, Logstash/Fluentd, Redis, Elasticsearch, and PostgreSQL.",
        "Integrated Java backend APIs cleanly with a modern React.js & Tailwind CSS user activity interface.",
      ],
      outcomes: [
        "Real-time user activity monitoring with automated behavioral anomaly detection.",
        "Multi-layer risk scoring architecture balancing low-latency caching, searchability, and relational integrity.",
      ],
    },
    {
      id: "geo-smart-attendance",
      slug: "geo-smart-attendance",
      kind: "academic",
      title: "Smart Attendance System",
      subtitlePrefix: "Academic Project · GPS & Geo-Fencing Verification",
      shortDesc:
        "Automated attendance platform using HTML, CSS, JavaScript, GPS Geo-Location APIs, Java backend validation, Geo-Fencing, and MySQL.",
      category: "Full-Stack & IoT",
      theme: "cobalt",
      role: "Backend & Web Developer",
      timeframe: "B.E. CSE Academic Project",
      organization: "V.S.B Engineering College",
      techStack: [
        "Java",
        "MySQL",
        "HTML5",
        "CSS3",
        "JavaScript",
        "GPS",
        "Geo-Location APIs",
        "Geo-Fencing",
      ],
      overview:
        "An automated attendance management web application engineered to eliminate manual roll calls and proxy attendance. The client captures real-time device GPS coordinates via browser Geo-Location APIs while a Java backend enforces strict Geo-Fencing perimeter validation before committing attendance logs to MySQL.",
      problemStatement:
        "Manual attendance tracking consumes valuable classroom time and remains vulnerable to proxy check-ins, while simple client-side check-in forms without location validation can be easily spoofed or submitted remotely.",
      engineeringApproach: [
        "Built a clean, accessible web check-in interface using HTML, CSS, and JavaScript integrated with browser Geo-Location APIs to retrieve real-time GPS coordinates.",
        "Implemented server-side Geo-Fencing validation in Java to compute whether incoming user coordinates fall strictly inside authorized zone boundaries.",
        "Enforced backend-level location checks prior to recording attendance so unauthorized remote submissions are rejected before database insertion.",
        "Designed a normalized MySQL schema to securely store verified user attendance records with timestamps and validation status.",
      ],
      architectureStages: [
        {
          id: "client",
          step: "01",
          label: "Browser Check-In UI",
          tech: "HTML · CSS · JavaScript",
          summary:
            "Responsive frontend interface guides users through live location capture and instant attendance submission.",
        },
        {
          id: "gps",
          step: "02",
          label: "Coordinate Capture",
          tech: "GPS & Geo-Location APIs",
          summary:
            "Acquires real-time latitude and longitude coordinates directly from the user's device.",
        },
        {
          id: "fence",
          step: "03",
          label: "Java Geo-Fence Engine",
          tech: "Java Backend & Geo-Fencing",
          summary:
            "Server-side Java business logic verifies real-time coordinates against authorized boundary zones to block proxy check-ins.",
        },
        {
          id: "db",
          step: "04",
          label: "Verified Storage",
          tech: "MySQL Database",
          summary:
            "Validated attendance records are securely committed to MySQL with accurate time and location verification flags.",
        },
      ],
      highlights: [
        "Real-time GPS coordinate verification prevents remote proxy attendance.",
        "Clean separation between frontend Geo-Location capture and Java server-side Geo-Fencing validation.",
        "Reliable MySQL persistence layer for structured attendance auditing.",
      ],
      outcomes: [
        "Automated end-to-end attendance tracking without manual paper registers.",
        "Higher check-in accuracy and proxy prevention through real-time Geo-Fencing verification.",
      ],
    },
  ] as ProjectCaseStudy[],

  journalEntries: [
    {
      id: "nlp-finance-ner-notes",
      title: "Structuring Revenue Signals from Unstructured Financial Reports with NER",
      tag: "AI & NLP",
      date: "Jan 2026",
      readTime: "4 min read",
      accentColor: "#EC4899",
      excerpt:
        "Notes from my Infosys Springboard 6.0 AI Internship on turning noisy corporate financial filings into clean, structured business metrics.",
      sections: [
        {
          heading: "Why Unstructured Financial Reports Are Tricky",
          body: [
            "During my Infosys Springboard 6.0 AI Internship, working on the Finance Insight NER model showed me immediately that financial reports are rarely uniform. Even within the same sector, companies describe revenue, fiscal quarters, and growth metrics using wildly varied phrasing, currency notations, and nested narrative context.",
            "Standard regular expressions break quickly when a single paragraph mentions prior-year revenue, projected guidance, and operating expenses side by side. Named Entity Recognition (NER) solves this by learning contextual boundaries rather than relying purely on rigid string patterns.",
          ],
        },
        {
          heading: "From Raw Text Processing to Structured Insights",
          body: [
            "A large share of model reliability comes down to dataset preparation: stripping formatting noise, preserving numerical punctuation, and aligning entity spans cleanly across financial sentences.",
            "Once the NER pipeline isolates revenue figures and core business entities, structuring them into normalized records transforms slow manual document reading into fast, queryable financial intelligence.",
          ],
        },
      ],
      keyTakeaways: [
        "Clean text preprocessing is just as critical as model selection for financial NLP.",
        "Context-aware NER differentiates actual reported revenue from forecasts and comparative figures.",
        "Structuring unstructured datasets bridges raw NLP inference with real business decision workflows.",
      ],
    },
    {
      id: "ueba-streaming-architecture",
      title: "Designing Multi-Layer Anomaly Detection for UEBA with Kafka & ML",
      tag: "Cybersecurity & Data",
      date: "2025",
      readTime: "5 min read",
      accentColor: "#4B6BF5",
      excerpt:
        "How combining Logstash/Fluentd, Apache Kafka, Isolation Forest, Autoencoders, and a polyglot database stack enables responsive risk scoring.",
      sections: [
        {
          heading: "Pairing Isolation Forest with Autoencoders",
          body: [
            "In our User and Entity Behavior Analytics (UEBA) academic project, relying on static security thresholds felt fragile—attackers or compromised accounts often operate inside normal-looking boundaries until multiple signals combine.",
            "Using Isolation Forest alongside Autoencoders gives complementary coverage: Isolation Forest rapidly isolates unusual point anomalies across telemetry features, while Autoencoders learn compressed representations of normal activity patterns and flag high reconstruction errors when behavior diverges.",
          ],
        },
        {
          heading: "Why Three Data Stores Work Together",
          body: [
            "Each storage engine in our pipeline solves a different operational job: Apache Kafka decouples incoming telemetry bursts collected by Logstash/Fluentd, Redis holds hot risk scores for sub-second dashboard reads, Elasticsearch powers flexible log search during incident triage, and PostgreSQL safeguards structured entity records and risk history.",
          ],
        },
      ],
      keyTakeaways: [
        "Streaming ingestion via Kafka prevents ML inference spikes from dropping telemetry logs.",
        "Combining tree-based isolation with neural reconstruction improves behavioral anomaly coverage.",
        "Purpose-built storage (Redis + Elasticsearch + PostgreSQL) outperforms forcing one database to do everything.",
      ],
    },
    {
      id: "geo-fencing-java-attendance",
      title: "Preventing Proxy Check-Ins Using Geo-Location APIs and Server-Side Java Logic",
      tag: "Backend & Systems",
      date: "2025",
      readTime: "3 min read",
      accentColor: "#F59E0B",
      excerpt:
        "Architectural lessons from building a Geo-Fencing Smart Attendance System backed by Java validation and MySQL.",
      sections: [
        {
          heading: "Never Trust Client-Side Checks Alone",
          body: [
            "When building the Smart Attendance System using HTML, CSS, JavaScript, and browser Geo-Location APIs, the frontend is responsible for capturing live GPS coordinates smoothly. However, validating whether a user actually sits inside the authorized perimeter must happen on the Java backend.",
            "Running Geo-Fencing boundary calculations in Java before any MySQL insert ensures that attendance rules stay centralized, tamper-resistant, and auditable.",
          ],
        },
        {
          heading: "Balancing Accuracy with Real-World GPS Drift",
          body: [
            "Real-world GPS coordinates naturally exhibit slight indoor variance. Designing clean Geo-Fence radius validation and pairing real-time verification timestamps in MySQL improves accuracy while keeping everyday student check-ins smooth and dependable.",
          ],
        },
      ],
      keyTakeaways: [
        "Browser Geo-Location APIs provide convenient capture, while Java backend Geo-Fencing enforces trust.",
        "Normalized MySQL tables ensure verified attendance logs remain auditable and consistent.",
      ],
    },
  ] as JournalEntry[],

  education: [
    {
      institution: "V.S.B Engineering College, Karur",
      degree: "B.E. Computer Science & Engineering",
      period: "2023 – 2027",
      scoreLabel: "CGPA",
      scoreValue: "7.82",
      highlights: [
        "Core focus on Java, Object-Oriented Programming (OOP), SQL, and Database Management Systems (DBMS).",
        "Built multi-layer academic projects spanning Cybersecurity UEBA systems and Geo-Location Full-Stack web apps.",
      ],
      current: true,
    },
    {
      institution: "Bharathi Vidya Bhavan MHSS, Erode",
      degree: "Higher Secondary Certificate (H.S.C)",
      period: "2022 – 2023",
      scoreLabel: "Percentage",
      scoreValue: "75.5%",
      highlights: [
        "Completed Higher Secondary education in Erode with strong quantitative and analytical foundations.",
      ],
      current: false,
    },
    {
      institution: "St. Joseph's MHSS, Chengalpet",
      degree: "Secondary School Leaving Certificate (S.S.L.C)",
      period: "2020 – 2021",
      scoreLabel: "Result",
      scoreValue: "Pass",
      highlights: [
        "Completed foundational secondary schooling.",
      ],
      current: false,
    },
  ],

  skillGroups: [
    {
      id: "languages-core",
      title: "Languages & CS Fundamentals",
      description: "Core programming and foundational computer science principles.",
      accent: "#FFBF3C",
      skills: [
        { name: "Java", context: "Backend logic, OOP & UEBA / Geo-Attendance" },
        { name: "SQL", context: "Relational querying, joins & schema design" },
        { name: "Object-Oriented Programming", context: "Modular, maintainable architecture" },
        { name: "Database Management (DBMS)", context: "ACID integrity & normalization" },
      ],
    },
    {
      id: "backend-data",
      title: "Backend, Streaming & Databases",
      description: "Frameworks, event pipelines, and high-performance storage systems.",
      accent: "#4B6BF5",
      skills: [
        { name: "Spring Boot", context: "Enterprise Java REST services" },
        { name: "FastAPI", context: "Lightweight high-speed API serving" },
        { name: "PostgreSQL", context: "Structured risk & audit storage" },
        { name: "MySQL", context: "Verified attendance persistence" },
        { name: "Apache Kafka", context: "Real-time event & log streaming" },
        { name: "Elasticsearch", context: "Full-text indexing & telemetry search" },
        { name: "Redis", context: "In-memory risk-score caching" },
        { name: "Logstash / Fluentd", context: "Log collection & ingestion pipelines" },
      ],
    },
    {
      id: "web-frontend",
      title: "Web & Frontend Engineering",
      description: "Interactive, responsive interfaces for security and utility tools.",
      accent: "#F67CB8",
      skills: [
        { name: "HTML5 & CSS3", context: "Semantic structure & responsive layouts" },
        { name: "JavaScript", context: "Client interactivity & Geo-Location APIs" },
        { name: "React.js", context: "Component-driven UEBA monitoring UI" },
        { name: "Tailwind CSS", context: "Utility-first modern styling" },
        { name: "GPS & Geo-Location APIs", context: "Real-time coordinate verification" },
      ],
    },
    {
      id: "ai-security",
      title: "AI, NLP & Cybersecurity",
      description: "Applied machine learning for language extraction and threat detection.",
      accent: "#10B981",
      skills: [
        { name: "NLP & NER", context: "Finance Insight entity extraction" },
        { name: "Isolation Forest", context: "Unsupervised outlier anomaly detection" },
        { name: "Autoencoders", context: "Behavioral baseline reconstruction" },
        { name: "UEBA & Risk Scoring", context: "User & entity activity monitoring" },
        { name: "Geo-Fencing Logic", context: "Anti-proxy spatial boundary validation" },
      ],
    },
  ] as SkillGroup[],

  certifications: [
    {
      id: "nasscom-genai",
      issuer: "NASSCOM",
      title: "Generative AI Fluency",
      category: "Generative AI",
      description:
        "Credential validating foundational fluency in generative AI concepts, prompting principles, and responsible practical applications.",
      accentColor: "#EC4899",
    },
    {
      id: "aws-cloud-101",
      issuer: "AWS Educate",
      title: "Cloud 101",
      category: "Cloud Computing",
      description:
        "Hands-on introduction to core AWS cloud architecture, compute, storage, networking, and security fundamentals.",
      accentColor: "#F59E0B",
    },
    {
      id: "nptel-big-data",
      issuer: "NPTEL",
      title: "Big Data Computing",
      badge: "Elite Badge",
      category: "Distributed Data",
      description:
        "Earned the Elite Badge recognizing strong academic mastery across distributed storage, data processing paradigms, and big data systems.",
      accentColor: "#4B6BF5",
    },
    {
      id: "kaggle-google-agents",
      issuer: "Kaggle & Google",
      title: "AI Agents Intensive Course with Google",
      category: "AI Agents",
      description:
        "Completed intensive training on tool-using AI agent architectures, reasoning workflows, and applied agent engineering.",
      accentColor: "#10B981",
    },
    {
      id: "infosys-java",
      issuer: "Infosys Springboard",
      title: "Java Foundation",
      category: "Core Programming",
      description:
        "Industry-backed certification covering core Java syntax, OOP principles, collections, and structured application development.",
      accentColor: "#8B5CF6",
    },
  ] as CertificationItem[],

  achievements: [
    {
      title: "Karate Black Belt",
      subtitle: "Achieved Black Belt at Final Stage",
      detail:
        "Years of dedicated martial arts training culminating in a final-stage Black Belt—building discipline, composure under pressure, and persistence.",
      badge: "Discipline & Focus",
      accent: "#141414",
    },
    {
      title: "Hindi Language Graduate",
      subtitle: "Completed Graduate-Level Certification",
      detail:
        "Completed full graduate-level certification in Hindi language proficiency, strengthening multilingual fluency across technical and cultural contexts.",
      badge: "Linguistic Mastery",
      accent: "#EC4899",
    },
    {
      title: "Abacus Graduate",
      subtitle: "Completed Graduate-Level Certification",
      detail:
        "Completed graduate-level Abacus training, sharpening mental arithmetic speed, pattern recall, and analytical focus.",
      badge: "Mental Agility",
      accent: "#4B6BF5",
    },
  ],
};
