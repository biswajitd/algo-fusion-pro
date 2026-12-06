import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { Download, ExternalLink, GraduationCap, Scale, Sparkles, Brain, Mic, Database, Music, Fingerprint, Mail, Wrench, Stethoscope, Languages, FileSpreadsheet, Presentation, CheckCircle2, Info, ArrowRight, FileText, ShoppingCart, Building2, ClipboardList, Globe, Atom, Clapperboard, Hotel, Smile, Image, Smartphone, PenTool, Laptop, BarChart3 } from "lucide-react";

const macForgeFeatures = [
  "Zero-hardware remote cloud compilation — build complete macOS .app bundles from Windows on dedicated GitHub runners",
  "Dual architecture targeting for native Apple Silicon (arm64), Intel (x86_64), or parallel dual builds in one run",
  "Automated Spec File Doctor rewrites Windows paths, strips .ico assets, disables console/UPX flags, and injects BUNDLE() blocks",
  "AST-based dependency generator parses project imports to construct accurate requirements.txt manifests",
  "Binary verification with lipo validates the processor slice of every compiled binary before delivery",
  "Single-trigger sentinel pipeline transfers files first, then fires one build trigger to avoid redundant workflow runs",
  "Smart file scanner excludes virtual environments, bytecode caches, and .git trees with custom .macforgeignore rules",
  "40 MB ceiling guards keep uploads lean and builds fast",
  "Live build terminal streams stage status, progress polling, runner logs, and failure-step diagnostics in the UI",
  "Symlink-preserving archive extraction via ditto keeps macOS frameworks intact for distribution",
];

const dataForgeFeatures = [
  "Multi-provider LLM routing — switch instantly between private local models via Ollama and cloud APIs like Anthropic Claude and OpenAI",
  "Natural language formula generation converts plain English into optimized Excel and Google Sheets formulas with logic explanations",
  "Macro and script automation writes production-ready VBA macros, Google Apps Scripts, and Python routines",
  "Formula debugger and logic explainer pinpoints syntax errors and broken references, returning corrected formulas",
  "Machine learning anomaly detection using Isolation Forest, Z-score, and IQR algorithms to flag outliers and data drift",
  "Automated data health audits score missing fields, schema inconsistencies, trailing whitespace, and duplicates",
  "Conversational data exploration for querying, filtering, and aggregating CSV, Excel, and Parquet files in plain English",
  "Sandboxed Python execution runs pandas and numpy calculations in real time inside a secure runtime",
  "Dynamic visualization engine builds distribution charts, correlation heatmaps, time-series projections, and category breakdowns",
  "Executive PDF and Excel reporting compiles findings, dashboards, and anomaly audit logs into formatted documents",
  "Defensive startup and preflight diagnostics verify interpreter and package compatibility with clear in-browser errors",
  "Modern modular Streamlit architecture designed for responsive, organized data workflows",
];

const mockTestEngMedLawFeatures = [
  "Engineering, medical, law, and ISI admission exam coverage in one package",
  "Subject-wise practice modules for JEE, NEET, CLAT, and ISI entrance patterns",
  "Real exam simulation with timed sections and realistic question formats",
  "Detailed answers and step-by-step explanations for every question",
  "Adaptive difficulty to match the candidate's performance and improve weak areas",
  "Performance analytics with score breakdowns and topic-wise strengths",
  "Customizable mock tests to practice specific sections or full exams",
  "Offline desktop use after download for uninterrupted practice",
  "Regular updates to reflect current exam patterns and question styles",
  "User-friendly interface designed for quick setup and focused practice",
];

const mockTestBankingFeatures = [
  "Specialized question bank for banking recruitment and employment exams",
  "Coverage of IBPS PO/Clerk, SBI PO/Clerk, RBI Assistant, and regional rural banks",
  "Real exam simulation with timed sections and realistic question formats",
  "Detailed answers and step-by-step explanations for every question",
  "Adaptive difficulty to match the candidate's performance and improve weak areas",
  "Performance analytics with score breakdowns and topic-wise strengths",
  "Customizable mock tests to practice specific sections or full exams",
  "Offline desktop use after download for uninterrupted practice",
  "Regular updates to reflect current exam patterns and question styles",
  "User-friendly interface designed for quick setup and focused practice",
];

const mockTestMBAFeatures = [
  "MBA entrance exam focus for CAT, XAT, GMAT, SNAP, NMAT, and MAT",
  "Quantitative aptitude, verbal ability, data interpretation, and logical reasoning sections",
  "Real exam simulation with timed sections and realistic question formats",
  "Detailed answers and step-by-step explanations for every question",
  "Adaptive difficulty to match the candidate's performance and improve weak areas",
  "Performance analytics with score breakdowns and topic-wise strengths",
  "Customizable mock tests to practice specific sections or full exams",
  "Offline desktop use after download for uninterrupted practice",
  "Regular updates to reflect current exam patterns and question styles",
  "User-friendly interface designed for quick setup and focused practice",
];

const mockTestGovtFeatures = [
  "Comprehensive coverage of central and state government employment exams",
  "Practice sets for SSC, Railway, Defence, Police, and Public Service Commission tests",
  "Real exam simulation with timed sections and realistic question formats",
  "Detailed answers and step-by-step explanations for every question",
  "Adaptive difficulty to match the candidate's performance and improve weak areas",
  "Performance analytics with score breakdowns and topic-wise strengths",
  "Customizable mock tests to practice specific sections or full exams",
  "Offline desktop use after download for uninterrupted practice",
  "Regular updates to reflect current exam patterns and question styles",
  "User-friendly interface designed for quick setup and focused practice",
];

const mockTestCertFeatures = [
  "Certification exam practice for professional and technical qualifications",
  "Coverage of CFA, CS, CA foundation, digital marketing, cloud, and IT certifications",
  "Real exam simulation with timed sections and realistic question formats",
  "Detailed answers and step-by-step explanations for every question",
  "Adaptive difficulty to match the candidate's performance and improve weak areas",
  "Performance analytics with score breakdowns and topic-wise strengths",
  "Customizable mock tests to practice specific sections or full exams",
  "Offline desktop use after download for uninterrupted practice",
  "Regular updates to reflect current exam patterns and question styles",
  "User-friendly interface designed for quick setup and focused practice",
];

const legalHelpFeatures = [
  "Instant legal guidance for common civil and criminal issues",
  "Searchable Q&A that returns relevant statutes and case summaries",
  "Plain-language explanations so non-lawyers can understand legal options",
  "Curated precedents highlighting similar judgments and outcomes",
  "Step-by-step remedies and suggested next actions for common problems",
  "Filter by jurisdiction to find High Court and Supreme Court decisions",
  "Downloadable summaries for easy reference and sharing with lawyers",
  "Regularly updated content to reflect recent judgments and legal changes",
  "Secure and private — no user data is shared without consent",
  "Designed for both citizens and lawyers to speed up legal research and case preparation",
];

const astroFeatures = [
  "Swiss Ephemeris engine delivers down-to-the-minute planetary accuracy",
  "Dynamic life timeline mapping major transits across your full lifespan",
  "Vimshottari Dasha periods with precise start and end dates",
  "Historical context for past events plus forecasts for future milestones",
  "Functional benefic & malefic analysis for personalised guidance",
  "Safe, tailored gemstone remedies to strengthen your planetary protectors",
  "Professional 48-page PDF report — pristine and ready to print",
  "In-depth coverage of core identity, emotional nature, and mental inclinations",
  "Ideal for professional astrologers to hand premium reports to clients",
  "Perfect for self-seekers wanting clarity on career peaks and life turning points",
];

const mockAppDescriptions = {
  engineering: `One app for the entrance exams that decide a decade: engineering, medicine, law, statistics and the science Olympiads. Each paper follows its own exam's pattern, duration and marking rules — including the negative marking and sectional structure that trip up first-time candidates.

EXAMS COVERED
• JEE Main and JEE Advanced
• NEET (UG) and NEET PG
• WBJEE and GATE
• CLAT
• ISI B.Stat
• Physics, Chemistry and Mathematics Olympiads
• English Grammar Efficiencies

HOW A TEST RUNS
• A fresh paper every attempt, assembled from hand-written and generated items in the exam's own style and difficulty band.
• Live countdown at the real duration; auto-submit when it hits zero.
• Physics, Chemistry and Mathematics items with worked explanations, so a wrong answer teaches the concept instead of just scoring a zero.
• Instant scorecard on the real marking scheme, with accuracy and full review.
• Subject-wise Practice sets for targeted revision before a full mock.

WHO IT IS FOR
Class 11–12 students and repeaters preparing for JEE or NEET, law aspirants working on CLAT speed, and Olympiad candidates who want timed practice rather than untimed problem sets.

No account, no advertisements. Results stay on your device.

Free trial on first install; a one-time device activation unlocks the full exam set.

Not affiliated with NTA, IITs, AIIMS, NLSIU, ISI, IIT council or any Olympiad board. Practice material only.`,
  banking: `Banking exams reward speed and accuracy under a clock, and that is what this app trains. Every attempt is a full-length paper built on the pattern, section structure, duration and marking scheme of the exam you pick — including negative marking wherever the real paper applies it.

EXAMS COVERED
• SBI PO — Preliminary
• IBPS PO — Preliminary
• IBPS Clerk — Preliminary and Main
• RBI Grade B
• NABARD Grade A / B — Phase I
• English Grammar Efficiencies

HOW A TEST RUNS
• A fresh paper is built for every attempt, so there is no fixed set to memorise.
• Live countdown in the exam's own timing; the paper submits itself at zero.
• Reading-comprehension passages and DI/LR caselets stay attached to their questions, exactly as they appear in the real paper.
• Instant scorecard on the real marking scheme, with accuracy and a question-by-question review that explains every answer.
• Subject-wise Practice sets run on the same clock when you want to drill one area instead of sitting a full paper.
• RBI Grade B papers from 2019, 2020, 2022 and 2023 sit alongside hand-written and auto-generated items.

BUILT TO BE USED OFFLINE
No account to create and no advertisements. Results and history stay on your device; activation is tied to the device.

Free trial on first install; a one-time device activation unlocks the full exam set.

Not affiliated with SBI, IBPS, RBI, NABARD or any examination body. All content is practice material, not an official question paper.`,
  mba: `The most complete version of the mock-test engine: nine admissions exams, real past papers where they exist, and a test interface that behaves like the one you will actually sit in front of.

EXAMS COVERED
• CAT — real past-paper questions from 1998 to 2024, checked against official answer keys
• GMAT Focus Edition — block-adaptive, with question difficulty responding to your accuracy and harder items weighing more in the scaled score
• XAT, including real previous-year questions
• MAT, SNAP and NMAT
• Digital SAT, GRE and Enhanced ACT — drawn from a 200,000-question bank
• English Grammar Efficiencies

THE CAT-STYLE INTERFACE
• Question palette with all five states — Answered, Not Answered, Not Visited, Marked for Review, Answered and Marked — colour-coded as CAT does it.
• Save & Next, Mark for Review & Next, Clear Response, and the same five-line submit summary before you finish.
• Sectional structure and timing, so you practise the clock discipline the exam demands, not just the questions.

AFTER THE TEST
• Scorecard on the real marking scheme with accuracy.
• Attempt history: every mock, adaptive GMAT session and practice set is saved with its score, so you can see the trend rather than a single number.
• Question-by-question review with explanations.

No account, no advertisements. History stays on your device.

Free trial measured in started tests; a one-time device activation unlocks unlimited attempts.

Not affiliated with IIMs, GMAC, XLRI, NTU, NMIMS, College Board, ETS or ACT Education. Past-paper content is included for practice; trademarks belong to their owners.`,
  government: `Government recruitment papers are long, sectional and unforgiving on time. This app reproduces that pressure: a full paper on the real pattern for the post you are targeting, with the same number of questions, the same sectional structure and the same negative marking.

EXAMS COVERED
• UPSC Civil Services (Prelims) — GS Paper I and CSAT Paper II
• SSC CGL — Tier I and Tier II
• NDA
• CDS
• RRB Group D
• RRB NTPC — CBT-1 and CBT-2
• English Grammar Efficiencies

HOW A TEST RUNS
• A new paper for every attempt — different questions each time.
• Live countdown in the exam's own timing, with auto-submit at zero.
• Passage-based sets (comprehension, DI, reasoning caselets) stay grouped with their shared context.
• Instant result on the real marking scheme with accuracy, plus a full review that explains every question.
• Subject-wise Practice sets on the same clock for focused revision.

WHAT YOU GET OUT OF IT
You see, attempt after attempt, where marks actually leak — a weak section, a slow question type, or negative marking eating a good score. The review screen turns that into something you can fix before the real paper.

No account, no advertisements. Results and history stay on your device.

Free trial on first install; a one-time device activation unlocks the full exam set.

Not affiliated with UPSC, SSC, RRB, or the Ministry of Defence. Practice material only, not an official question paper.`,
  certifications: `Professional certifications are failed on time management far more often than on knowledge. This app gives you the real thing: a full-length paper on the official pattern for the credential you are preparing for, with the actual question count, time limit and marking rules.

EXAMS COVERED
• CFA Level I and Level II
• FRM Part I and Part II
• PMP
• AWS Certified Solutions Architect — Associate (SAA-C03) and Professional (SAP-C02 / SAP-C03)
• Microsoft Azure Fundamentals (AZ-900) and Azure AI Fundamentals (AI-900)
• (ISC)² CISSP
• Scrum.org Professional Scrum Product Owner I (PSPO I)
• English Grammar Efficiencies

HOW A TEST RUNS
• Each attempt assembles a new paper, so repeated practice never becomes memorisation of one fixed set.
• Live countdown matched to the exam's duration; auto-submit when time expires.
• Scenario and caselet groups stay with their stem, the way they are presented in the real exam.
• Instant scorecard on the official marking scheme, with accuracy and a question-by-question review that explains the reasoning.
• Subject-wise Practice sets for drilling a single domain.

WHY IT IS DIFFERENT
Questions are written to the style, depth and distractor pattern of each credential — not generic trivia. Explanations tell you why the wrong options are wrong, which is where most exam prep falls short.

No account, no advertisements. History stays on your device.

Free trial on first install; a one-time device activation unlocks the full exam set.

Not affiliated with CFA Institute, GARP, PMI, Amazon Web Services, Microsoft, (ISC)² or Scrum.org. All trademarks belong to their owners.`,
  destiny: `A full natal and life-cycle report, not a one-screen sun-sign reading. Enter the birth date, time and place, and the app computes a Western tropical natal chart alongside the Vedic Vimshottari dasha system and Western developmental transits, then writes the whole arc of a life into a printable PDF.

WHAT THE REPORT CONTAINS
• Core identity — Sun, Moon and Ascendant, elemental balance and modality.
• Detailed placements — every planet by sign, house and house rulership, with the strength and the growth edge each one implies.
• Major aspects between planets, with the orb and the angle named.
• The birth star (nakshatra) and the dasha rhythm it sets.
• A mahadasha-by-mahadasha life narrative, with antardasha sub-periods.
• Life-stage chapters — childhood, adolescence, youth, middle age, mature age and old age — each weaving the ruling periods, the transits active in those years and the houses that govern them.
• Themed life predictions for career, relationships, finance, health and home, with the dasha windows in which each is expected to matter.
• Gemstone and remedial guidance drawn from the classical karaka and house-lord framework.
• Vitality, health and longevity overview, and a closing guidance chapter.

HOW IT IS BUILT
• Place of birth resolved to latitude, longitude and timezone — online lookup with an offline fallback, so small towns work too.
• Swiss Ephemeris planetary positions; sidereal and tropical zodiacs both used, each where the tradition calls for it.
• Output as a formatted PDF and as plain text you can keep or share.
• Report language selectable from 21 options — English, twelve Indian languages and eight international ones — with proper script shaping and right-to-left support, so Hindi, Bengali, Tamil, Urdu, Arabic, Chinese and Japanese all render correctly rather than as broken glyphs.

PRIVACY
Birth details are used to compute the chart on your device. Place lookup and translation use online services only when you use those features.

For entertainment and personal reflection. Not medical, psychological, financial or legal advice, and no outcome is guaranteed.`,
} as const;

type AppDescriptionKey = keyof typeof mockAppDescriptions;

interface UtilityCardActionsProps {
  downloadLink: string;
  appDownloadLink: string;
  featureLink: string;
  descriptionKey: AppDescriptionKey;
  descriptionTitle: string;
  onShowDescription: (title: string, content: string) => void;
}

const UtilityCardActions = ({
  downloadLink,
  appDownloadLink,
  featureLink,
  descriptionKey,
  descriptionTitle,
  onShowDescription,
}: UtilityCardActionsProps) => (
  <div className="grid gap-3 sm:grid-cols-2">
    <div className="flex flex-col gap-3">
      <Button asChild variant="hero" size="lg" className="w-full">
        <a href={downloadLink} target="_blank" rel="noopener noreferrer">
          <Download className="w-4 h-4" />
          Download
        </a>
      </Button>
      <Button asChild variant="cta" size="lg" className="w-full">
        <a href={appDownloadLink} target="_blank" rel="noopener noreferrer">
          <Download className="w-4 h-4" />
          Download App
        </a>
      </Button>
    </div>
    <div className="flex flex-col gap-3">
      <Button asChild variant="outline" size="lg" className="w-full group">
        <a href={featureLink}>
          <Info className="w-4 h-4" />
          Learn more
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </Button>
      <Button
        type="button"
        variant="outline"
        size="lg"
        className="w-full"
        onClick={() => onShowDescription(descriptionTitle, mockAppDescriptions[descriptionKey])}
      >
        <FileText className="w-4 h-4" />
        Description
      </Button>
    </div>
  </div>
);

const aiTutorFeatures = [
  "Universal subject mastery — math, science, humanities, coding and beyond",
  "Multi-format input: type a question or upload PDF, DOCX, TXT or images",
  "Snap a photo of any textbook page and get instant, accurate solutions",
  "Generates a beautifully formatted PDF with step-by-step explanations",
  "Zero installation — portable .exe, just download and double-click",
  "Perfect for school, college, competitive prep and parents helping kids",
  "Lightning-fast processing powered by an advanced AI reasoning engine",
  "Detailed working shown like a personal tutor, not just final answers",
  "Handles complex equations, proofs, essays, comprehension and diagrams",
  "Tip: keep uploads to 10–15 pages per request for the fastest results",
];

const youtubeSpeechFeatures = [
  "Extract transcripts from multiple YouTube URLs simultaneously — no playback needed",
  "Zero-playback extraction: skip buffering and load captions instantly in the background",
  "Automatic language detection tags the original language of every video",
  "Seamless translation into English for unified cross-language analysis",
  "Translate final results into any language you choose for global sharing",
  "Text-to-audio conversion turns translated PDF reports into lifelike audio files",
  "Sleek desktop GUI designed for efficient batch processing and one-click exports",
  "Export clean, structured transcripts and insights as print-ready PDFs",
  "Built for researchers, content creators, marketers and data analysts",
  "Turn hours of global video content into actionable insights in seconds",
];

const backupProFeatures = [
  "Comprehensive 4-in-1 data management covering backup, recovery, and storage optimization",
  "Smart incremental backup technology to save time and drastically reduce storage consumption",
  "A Professional‑grade security that locks or encrypts files and folders, with optional encrypted backup to a secure online account",
  "Intelligent duplicate file and folder finder to safely identify redundancies and reclaim wasted disk space",
  "Automated background backups for continuous, stress-free data protection without interrupting your workflow",
  "Deep scan algorithms capable of rescuing fragmented and lost data across multiple drive types",
  "Precision duplicate analysis based on core file data and sizes, rather than just matching file names",
  "Completely secure, local desktop operation after download for absolute data privacy",
  "Lightweight architecture designed to run silently without draining your computer's system resources",
  "User-friendly interface built for quick configuration, intuitive disk management, and one-click restorations",
];

const aiSongMashupFeatures = [
  "AI-powered vocal removal turns any track into a clean instrumental in seconds",
  "Intelligent song mashup engine blends multiple tracks into fresh, seamless compositions",
  "Voice mixing tools let you layer your own recordings or reference samples over music",
  "Lyric generator creates original lyrics in your chosen language and syncs them with the track",
  "One-click stem separation for vocals, drums, bass, and other instruments",
  "Real-time preview so you can fine-tune transitions, tempo, and key before exporting",
  "Export studio-quality mashups, instrumentals, and lyric videos in popular audio formats",
  "Beginner-friendly interface with flexible controls for hobbyists and professionals alike",
  "Perfect for content creators, DJs, musicians, and social-media remix projects",
  "Your personal AI studio for innovation, remixing, and unlimited musical exploration",
];

const signaScanFeatures = [
  "Comprehensive signature verification delivering clear verdicts: GENUINE, INCONCLUSIVE, or FORGED",
  "Advanced comparative technology rigorously analyzes questioned signatures against enrolled specimens",
  "Professional-grade analytical reporting generates exportable, detailed PDF documents",
  "Intelligent per-feature breakdown examines structural and geometric characteristics of every signature",
  "Streamlined workflows provide instant confidence metrics and similarity scores",
  "Deep algorithmic analysis detects subtle anomalies, hesitations, and inconsistencies",
  "Precision scoring based on intricate stroke data and individual writing traits",
  "Completely secure, offline desktop operation keeps confidential documents on your local machine",
  "Highly optimized architecture processes high-resolution signature images swiftly",
  "User-friendly interface for quick specimen enrollment, visual comparisons, and one-click reports",
];

const mailReplyFeatures = [
  "Comprehensive 3-in-1 email management: local archiving, attachment analysis, and reply drafting",
  "Smart auto-detection instantly configures IMAP servers based on your email domain",
  "Professional-grade security processes login via App Passwords locally — credentials never stored",
  "Intelligent folder structuring organizes mail by sender, sorting .eml files, bodies, and attachments",
  "Precision intent categorization distinguishes meetings, invoices, complaints, and urgent orders",
  "Completely secure, offline desktop operation keeps private emails and attachments on your system",
  "Lightweight architecture reads, analyzes, and drafts context-aware replies without memory strain",
  "User-friendly interface for quick date-filtering, custom domain routing, and signature setup",
  "Automated reply drafting saves hours on repetitive client and customer communications",
  "Perfect for professionals, freelancers, and small businesses managing high-volume inboxes",
];

const winRescueFeatures = [
  "Comprehensive 5-in-1 system management: boot repair, image backups, data rescue, malware defense, and hardware diagnostics",
  "Flexible deployment runs from live Windows, WinRE, or any bootable WinPE USB drive",
  "Professional-grade boot repair resolves Blue Screens, boot loops, corrupted BCDs, and damaged MBRs",
  "Intelligent partition management rescans disks, repairs volumes, assigns letters, and guides recovery",
  "Automated PC tune-up cleans junk, maintains SSD/HDD, trims startup programs, and restores network connectivity",
  "Deep diagnostics evaluate S.M.A.R.T. disk health, stress-test CPUs, test RAM, and detect failing components",
  "Precision malware defense powered by Microsoft Defender for real-time protection and rootkit scanning",
  "Completely secure, local operation rescues private files to an external drive before high-risk changes",
  "Robust backup architecture creates full system images and executes bare-metal restorations",
  "User-friendly interface for driver troubleshooting, registry repair, and fixing update-caused startup failures",
];

const medGuideFeatures = [
  "Comprehensive clinical reference covering diseases, conditions, symptoms, and toxicological poisoning exposures",
  "Dual-input interface supporting both rapid free-text typing and hands-free microphone voice queries",
  "Detailed pharmaceutical monographs with recommended medications, active chemical ingredients, and adult dosing regimens",
  "Advanced interaction analysis engine highlighting critical adverse drug reactions, warnings, and safety contraindications",
  "Professional-grade PDF reporting with title bands, medication cards, and emergency warning banners",
  "Multilingual document generation for seamless translation and export of clinical reference reports",
  "Hybrid data architecture combining a fast offline database with verified online sources",
  "Dedicated emergency toxicology protocols with prominent warning alerts for critical poisoning inquiries",
  "Completely secure, local desktop operation keeping your clinical research and queries strictly private",
  "User-friendly interface for rapid condition searching, intuitive monograph navigation, and one-click PDF exports",
];

const speakRightFeatures = [
  "Comprehensive 3-in-1 system: live speech recognition, real-time grammar correction, and automated PDF progress reporting",
  "Smart voice-activated recording that engages the moment you talk and stays in standby when silent",
  "Advanced pre-roll audio buffering that eliminates clipped first words by anticipating speech start",
  "Live multi-language translation allowing you to speak in your preferred language and see instant English equivalents",
  "Instant side-by-side grammar evaluation with live transcriptions, identified errors, and corrected sentences",
  "Professional-grade PDF reporting with color-coded feedback—red strikethroughs for mistakes and green for ideal corrections",
  "Visual achievement indicators including per-sentence breakdown cards and 'Perfect!' validation ticks",
  "High-sensitivity audio engine with adaptive noise thresholding for clean capture in noisy environments",
  "Completely secure, local desktop operation ensuring your voice recordings and practice sessions remain private",
  "User-friendly interface for rapid language selection, one-click session management, and instant exportable reports",
];

const incomeTaxFeatures = [
  "Universal document support: reads loose or archived pay slips, Form 16 Part B, AIS/TIS, and bank interest statements from a folder",
  "Smart data consolidation: rapid folder selection automatically gathers all tax documents into a single processing queue",
  "Dual regime comparison: side-by-side breakdown of tax liability under both Old and New tax regimes",
  "Discrepancy detection engine highlights disputes, inconsistencies, and mismatches across multiple documents",
  "Professional Excel reporting generates Income_Tax_Report_FY2025-26.xlsx with clean layouts, title bands, and live formulas",
  "Secure handling of protected files: skips and logs unreadable or password-protected PDFs without guessing",
  "Audit & alerts: prominent warnings for missing data or unmatched income streams to prevent filing errors",
  "Local & private operation: runs entirely on your desktop to keep sensitive financial documents secure",
  "User-friendly interface with simple folder selection, hands-free automated extraction, and one-click spreadsheet export",
  "Built for professionals and individuals who want accuracy, transparency, and confidence in tax review",
];

const autodeckFeatures = [
  "Dual-input interface supporting both direct text box entry and PDF file upload",
  "Automated PowerPoint generation with attractive, theme-based slides tailored to your content",
  "Optional in-built voice narration embedded directly into presentation slides for seamless delivery",
  "Flexible customization: choose the exact number of slides and your preferred slide theme",
  "Smart summarization engine condenses long text or uploaded PDFs into clear, concise summaries",
  "Converts PDFs into structured data, enabling easier analysis and reuse of document content",
  "Perfect for office presentations, team briefings, and professional communication workflows",
  "Consistent, polished formatting so every deck looks studio-quality without manual design work",
  "Runs locally on your desktop, keeping confidential documents private and secure",
  "User-friendly interface designed for quick setup, intuitive navigation, and efficient output",
];

const docMindFeatures = [
  "PowerPoint engine generating a user-defined number of slides with optional embedded voice narration",
  "Executive summary generator producing concise overviews plus spoken MP3 briefings for review on the move",
  "Interactive Q&A module that answers questions about your document, citing the exact source page every time",
  "Data extraction tools pulling metrics, lists, and structured information into tables, JSON, CSV, or Excel",
  "Side-by-side comparison engine for proposals, quarterly reports, drafts, and research studies",
  "Multilingual translation suite covering 30+ languages, with plain-language rewriting of dense jargon",
  "Content drafting assistant that creates new material strictly aligned with the verified source of truth",
  "Financial analysis toolkit with ratios, trends, Z-scores, red-flag detection, charts, and Excel workbooks",
  "Insight engine surfacing entities, obligations, risks, timelines, readability scores, and PII exposure",
  "User-friendly interface built for seamless navigation and professional-grade output in a few clicks",
];

const smartdostFeatures = [
  "Simple text input — just describe the product you are looking for in a line or two",
  "Automated web search scanning Indian e-commerce and retail sites for matching listings",
  "Comprehensive product listing sorted from lowest to highest price at a glance",
  "Price visualization graph revealing how the market price varies across vendors",
  "Professional PDF report with specifications, prices, and vendor details ready to share",
  "Eliminates hours of manual tab-hopping and comparison spreadsheets",
  "Tuned for the Indian market, with familiar retailers and rupee pricing",
  "Helps teams justify purchase decisions with documented, dated evidence",
  "Runs on your desktop for everyday procurement and personal buying alike",
  "Clear navigation and efficient output generation for daily organizational use",
];

const floorPlanFeatures = [
  "Dual input options — type your requirements or speak them via microphone in multiple languages",
  "Automated floor plan generation producing accurate layouts from plot area and stated needs",
  "3D visualization engine delivering interactive views for better spatial understanding",
  "Adjustable interior layouts to customize rooms, walls, and furnishings",
  "Sectional and cutaway views illustrating multi-floor structures and independent flats",
  "Dimension control for wall thickness, room height, and other build parameters",
  "Export to PDF and AutoCAD formats for professional sharing and downstream drafting",
  "Purpose-built for architects, civil engineers, and real estate developers",
  "Suitable for both domestic residences and industrial project layouts",
  "User-friendly interface designed for quick input, clear visualization, and flexible output",
];

const quotationBuilderFeatures = [
  "GST-compliant Indian quotation format with licensed version details (valid until 2027, v1.0, serial number)",
  "Step-by-step input workflow starting from product specifications — pump details, brand, standards, city",
  "Flexible document sourcing: select or create a download folder, add price lists, supplier offers, past quotations",
  "Search configuration panel with adjustable duration, document limits up to 150, image toggle, and proxy settings",
  "Built-in Test Connection button to validate internet or office proxy setup before a run",
  "Multi-stage workflow: Search & Download, Analysis & Prepare, Estimation, and Bid Documents",
  "Extra controls for entering rates, running comparisons, opening folders, and stopping a job mid-run",
  "Tabbed navigation for Activity, Documents, Items (BOQ), Quotation details, and My Company",
  "Live workspace log for real-time activity tracking, error reporting, and document handling",
  "Built for engineers, procurement teams, and business managers preparing compliant, accurate bids",
];

const webForgeFeatures = [
  "Text input interface — describe the webpage you want in plain language",
  "Automated webpage generation producing a fully structured, visually appealing page",
  "Download option to save generated webpages locally for offline use or further editing",
  "GitHub integration that pushes your page into a new repository for instant deployment",
  "Customizable design themes with layout options suited to different use cases",
  "Error-free publishing workflow handling repository creation and uploads without manual steps",
  "No coding required — intuitive controls make it accessible to non-technical users",
  "Great for project documentation, product showcases, blogs, and internal portals",
  "Consistent, professional styling so every page looks designed, not generated",
  "Fast turnaround from idea to live page in a handful of clicks",
];

const stemEngineFeatures = [
  "Algebra & Calculus modules for equations, derivatives, integrals, and series expansions",
  "Linear Algebra engine for matrices, eigenvalues, and vector operations",
  "Physics & Engineering solvers covering mechanics, energy, civil structures, and thermal systems",
  "Chemistry toolkit for balancing reactions and generating molecular structures",
  "Astronomy integration delivering planetary positions and astrophysical calculations",
  "Statistics suite for probabilities, distributions, and hypothesis testing",
  "Graphing utility producing clear 2D and 3D visualizations of functions and datasets",
  "Image input support to upload figures or handwritten problems for automated recognition",
  "Step-by-step structured answers that teach the logic behind every solution",
  "User-friendly interface with categorized tabs for rapid access to scientific domains",
];

const mediaForgeFeatures = [
  "High-Definition Video Downloads supporting resolutions up to 4K and 8K across MP4, MKV, and WebM containers",
  "Integrated Audio Extraction converting online streams into MP3, M4A, FLAC, Opus, WAV, or OGG formats up to 320 kbps",
  "Batch & Multi-Link Processing for playlists, full channel archives, and custom multi-URL lists",
  "Subtitles & Captions Toolkit to download SRT/VTT tracks, embed captions, or export plain-text transcripts",
  "Built-in Session & Cookie Manager with integrated browser capture for login-required platforms",
  "Metadata & Artwork Embedding preserving uploader info, descriptions, chapter markers, and cover art",
  "Smart Queue & Bandwidth Control with simultaneous limits, fragment acceleration, speed caps, and pause/resume",
  "Structured File Organization using custom naming schemes and automated playlist-to-folder structuring",
  "Engine Logging & Diagnostics with real-time terminal output, error reporting, and one-click retry",
  "Modern, Intuitive Interface with light/dark themes, clipboard auto-detection, and keyboard shortcuts",
];

const hotelFlexFeatures = [
  "Drag-and-Drop Booking Calendar across six zoom levels with room assignments and instant availability validation",
  "AI Revenue Manager optimizing daily pricing via comp-set rates, booking pace, and seasonality within threshold rules",
  "Integrated Channel & GDS Management synchronizing rates and inventory across 20+ OTAs and GDS networks",
  "Direct Booking & Parity Protection with commission-free widgets and real-time OTA rate parity monitoring",
  "Magic Link Self-Service for contactless registration, ID uploads, express check-out, and pre-arrival upselling",
  "ReviewMinder Reputation Inbox aggregating reviews from nine platforms with sentiment analysis and reply templates",
  "Unified Point of Sale & Billing for restaurant, bar, and spa transactions posting directly to guest folios",
  "Smart Housekeeping & Maintenance tracking room status, auto-assigning cleans, and managing maintenance tickets",
  "Voucher & Gift Storefront selling gift cards and experience packages with automated liability and folio redemption",
  "Comprehensive Reporting & Night Audit with one-click close and 85 detailed CSV-exportable reports",
];

const sentimentFeatures = [
  "AI-powered sentiment analysis for reviews, comments, social posts, and customer feedback",
  "Multi-language support detecting tone and emotion across global text sources",
  "Real-time polarity scoring with positive, negative, neutral, and mixed classifications",
  "Entity-aware emotion detection linking opinions to specific products, people, or brands",
  "Visual dashboards and trend charts showing sentiment shifts over time",
  "Exportable PDF reports with highlighted phrases, scores, and actionable summaries",
  "Batch processing of CSV, Excel, or copied text lists for research and marketing teams",
  "Competitor comparison mode benchmarking sentiment across multiple brands or topics",
  "Completely secure, local desktop operation keeping your data off the cloud",
  "User-friendly interface for quick analysis, filtering, and one-click report generation",
];

const pictoryFeatures = [
  "AI-driven visual storytelling turning scripts, articles, or text into engaging videos",
  "Automatic scene selection matching your content with relevant stock imagery and clips",
  "Built-in voiceover engine with natural-sounding narration in multiple languages",
  "Caption and subtitle generation for accessibility and social-media reach",
  "Brand customization with logos, colors, fonts, and intro/outro templates",
  "Resize and repurpose videos for YouTube, Instagram, TikTok, and LinkedIn formats",
  "Music library and sound effects to match the mood of every scene",
  "Storyboard editing for fine-tuning visuals, pacing, and transitions",
  "Runs locally on your desktop for full control over proprietary content",
  "User-friendly timeline interface for fast video creation without editing expertise",
];

const nativeforgeFeatures = [
  "Text-to-native-app generation producing installable mobile and desktop applications",
  "Cross-platform export for Android, iOS, Windows, macOS, and Linux from one project",
  "Pre-built UI component library with native-looking buttons, lists, forms, and navigation",
  "Offline-first architecture so apps work without constant internet connectivity",
  "Push notification scaffolding and local data storage built in",
  "API connector modules to link your app with backend services and databases",
  "One-click build pipeline packaging binaries, installers, and app-store-ready bundles",
  "Custom branding with app icons, splash screens, themes, and color palettes",
  "Local project workspace keeping source code and assets under your control",
  "User-friendly workflow from idea to working native app in minutes",
];

const inkforgeFeatures = [
  "AI-assisted document drafting for reports, letters, contracts, and creative writing",
  "Smart rewriting tools that simplify, formalize, expand, or shorten any paragraph",
  "Grammar, tone, and style checking with contextual suggestions and fixes",
  "Template library for resumes, proposals, invoices, memos, and legal drafts",
  "Multi-format import and export supporting DOCX, PDF, TXT, and Markdown",
  "Voice-to-text input for hands-free drafting and quick note capture",
  "Version history and compare mode to track changes across document revisions",
  "Cited research assistant gathering web references and summarizing sources",
  "Completely secure, local desktop operation protecting confidential documents",
  "User-friendly editor with live preview, side panels, and one-click publishing",
];

const SoftwareUtilities = () => {
  const [activeDescription, setActiveDescription] = useState<{ title: string; content: string } | null>(null);

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-red-600">
            Utility Vault
          </h1>
          <p className="text-lg text-muted-foreground">
            Free and professional utilities built to help you learn, practice, and get
            reliable information — beyond trading.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Mock Test for Engineering Medical Law and ISI Admission Exam */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Mock Test for Engineering Medical Law and ISI Admission Exam</h2>
                <p className="text-primary text-sm font-medium">Professional Edition</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Prepare for the toughest entrance exams with a dedicated mock test module for
              Engineering, Medical, Law, and ISI admissions. Practice under realistic exam
              conditions with detailed explanations and performance analytics.
            </p>

            <div id="mock-test-eng-med-law-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {mockTestEngMedLawFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <UtilityCardActions
              downloadLink="https://drive.google.com/file/d/1Ewi0khwyG3x9rK8lLHIPCQRwnpyLE--N/view?usp=drive_link"
              appDownloadLink="https://drive.google.com/file/d/19w5VKPn3XSvNtKNI1Wx1m7T2BW7_gGmc/view?usp=drive_link"
              featureLink="#mock-test-eng-med-law-features"
              descriptionKey="engineering"
              descriptionTitle="Mock Test for Engineering"
              onShowDescription={(title, content) => setActiveDescription({ title, content })}
            />
            <p className="text-xs text-muted-foreground text-center mt-3">
              JEE • NEET • CLAT • ISI • Free download
            </p>
          </Card>

          {/* Mock Test for Banking Employment Exam */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Mock Test for Banking Employment Exam</h2>
                <p className="text-primary text-sm font-medium">Professional Edition</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Ace banking and employment recruitment exams with specialized practice sets for
              IBPS, SBI, RBI, and regional rural banks. Build speed, accuracy, and confidence
              before the real test.
            </p>

            <div id="mock-test-banking-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {mockTestBankingFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <UtilityCardActions
              downloadLink="https://drive.google.com/file/d/19t90DsH-agblpvzeZ2LnDup4obBM5u6o/view?usp=drive_link"
              appDownloadLink="https://drive.google.com/file/d/1U7JkagSLwSkQGgdM7cWRgg31GTQ0w26H/view?usp=drive_link"
              featureLink="#mock-test-banking-features"
              descriptionKey="banking"
              descriptionTitle="Mock Test for Banking"
              onShowDescription={(title, content) => setActiveDescription({ title, content })}
            />
            <p className="text-xs text-muted-foreground text-center mt-3">
              IBPS • SBI • RBI • Free download
            </p>
          </Card>

          {/* Mock Test for MBA Admission Exam */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Mock Test for MBA Admission Exam</h2>
                <p className="text-primary text-sm font-medium">Professional Edition</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Crack MBA entrance exams with focused mock tests for CAT, XAT, GMAT, SNAP,
              NMAT, and MAT. Sharpen your quantitative, verbal, DI, and reasoning skills with
              detailed solutions.
            </p>

            <div id="mock-test-mba-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {mockTestMBAFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <UtilityCardActions
              downloadLink="https://drive.google.com/file/d/1yWCRxn6P6A4LDvgx1LRgrSYYSuilwhn-/view?usp=drive_link"
              appDownloadLink="https://drive.google.com/file/d/1vNiOIdtrAVd-TH8C7H9fG0vvhEAawigm/view?usp=drive_link"
              featureLink="#mock-test-mba-features"
              descriptionKey="mba"
              descriptionTitle="Mock Test for MBA"
              onShowDescription={(title, content) => setActiveDescription({ title, content })}
            />
            <p className="text-xs text-muted-foreground text-center mt-3">
              CAT • XAT • GMAT • Free download
            </p>
          </Card>

          {/* Mock Test for Government Employment Exam */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Mock Test for Government Employment Exam</h2>
                <p className="text-primary text-sm font-medium">Professional Edition</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Target central and state government jobs with practice tests for SSC, Railway,
              Defence, Police, and Public Service Commission recruitment exams. Improve your
              speed and accuracy with realistic simulations.
            </p>

            <div id="mock-test-govt-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {mockTestGovtFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <UtilityCardActions
              downloadLink="https://drive.google.com/file/d/1tbVUR2b1qwxvRNR_HWTt__rD_DD0tCQu/view?usp=drive_link"
              appDownloadLink="https://drive.google.com/file/d/1f9MpUphPxoeSjW15G9aLozvSQTFZYB4F/view?usp=drive_link"
              featureLink="#mock-test-govt-features"
              descriptionKey="government"
              descriptionTitle="Mock Test for Government Exams"
              onShowDescription={(title, content) => setActiveDescription({ title, content })}
            />
            <p className="text-xs text-muted-foreground text-center mt-3">
              SSC • Railway • Defence • PSC
            </p>
          </Card>

          {/* Mock Test for Different Certifications Exam */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Mock Test for Different Certifications Exam</h2>
                <p className="text-primary text-sm font-medium">Professional Edition</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Prepare for professional certification exams across finance, law, IT, and digital
              domains. Practice with targeted question banks for CFA, CS, CA foundation, cloud,
              and more.
            </p>

            <div id="mock-test-cert-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {mockTestCertFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <UtilityCardActions
              downloadLink="https://drive.google.com/file/d/12CxhmtEU5XEaD2OEUhqVNgpZj8PV8s_J/view?usp=drive_link"
              appDownloadLink="https://drive.google.com/file/d/1N1wWXQwAYXYrVAiipKboTvyKm2OJsmdG/view?usp=drive_link"
              featureLink="#mock-test-cert-features"
              descriptionKey="certifications"
              descriptionTitle="Mock Test for Different Certifications"
              onShowDescription={(title, content) => setActiveDescription({ title, content })}
            />
            <p className="text-xs text-muted-foreground text-center mt-3">
              CFA • CS • CA • IT certifications • Free download
            </p>
          </Card>

          {/* Legal Help */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Legal Help Window</h2>
                <p className="text-primary text-sm font-medium">Legal Advice for All</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Scale className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Opens a dedicated window offering searchable legal guidance, plain-language
              summaries of relevant laws, and pointers to precedent cases — helping you
              understand your legal position quickly.
            </p>

            <div id="legal-help-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {legalHelpFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://legaladviceforall.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <ExternalLink className="w-4 h-4" />
                  Open Now
                </Button>
              </a>
              <a href="#legal-help-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Opens in a new tab • Free to use • Private & secure
            </p>
          </Card>

          {/* Astrology */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Decode Your Destiny</h2>
                <p className="text-primary text-sm font-medium">Astrological Life-Cycle Engine</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Go beyond vague daily horoscopes. Powered by the industry-standard Swiss
              Ephemeris, this engine turns raw birth data into a stunning 48-page life
              blueprint — mapping past events, future milestones, Dasha periods and
              tailored gemstone remedies with mathematical precision.
            </p>

            <div id="astro-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {astroFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <UtilityCardActions
              downloadLink="https://drive.google.com/file/d/1FXjeTvQC_cQxgHYRj76-LLENDJPHLLBE/view?usp=drive_link"
              appDownloadLink="https://drive.google.com/file/d/1tZTp1m_gKQmnTAhbY4e_r0XHah32bAMp/view?usp=drive_link"
              featureLink="#astro-features"
              descriptionKey="destiny"
              descriptionTitle="Decode Your Destiny"
              onShowDescription={(title, content) => setActiveDescription({ title, content })}
            />
            <p className="text-xs text-muted-foreground text-center mt-3">
              Swiss Ephemeris precision • 48-page PDF • Professional & personal use
            </p>
          </Card>

          {/* AI Universal Problem Solver & Tutor */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">AI Universal Problem Solver & Tutor</h2>
                <p className="text-primary text-sm font-medium">Your On-Demand Academic Companion</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Brain className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Stop hitting a wall on tough assignments. This portable AI engine solves
              problems across every subject and stream — from middle-school algebra to
              university-level mechanics. Type a question, or drop in a PDF, Word file,
              text file or even a photo of your textbook, and get a beautifully
              formatted PDF with step-by-step explanations in seconds. No installation,
              no bloatware — just download the .exe and start solving.
            </p>

            <div id="ai-tutor-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {aiTutorFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1OviZciaNBtX2OrLMJ4oQLGudwmLrfgYh/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#ai-tutor-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Portable .exe • No installation • Step-by-step PDF answers
            </p>
          </Card>

          {/* YouTube Speech Analyzer */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">YouTube Speech Analyzer</h2>
                <p className="text-primary text-sm font-medium">Global Insights, Instantly</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Mic className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Unlock the power of global video content without ever hitting "play." Paste
              a list of YouTube URLs and watch the software silently pull captions from
              every video, detect original languages, translate everything into English, and
              even convert your final report into lifelike audio. From research to
              marketing, turn hours of multilingual content into structured, actionable
              intelligence in seconds.
            </p>

            <div id="youtube-speech-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {youtubeSpeechFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1oG-5THIWUvAm6mvdiiSbYAz4nkNgJVPB/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <Link to="/software-utilities/youtube-speech-analyzer" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Multi-URL batch processing • Auto-translation • PDF + audio output
            </p>
          </Card>

          {/* Back Up Pro */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Back Up Pro</h2>
                <p className="text-primary text-sm font-medium">Professional Edition</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Database className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Safeguard your digital world with a single professional utility. Back Up Pro
              combines smart incremental backups, a powerful data-recovery engine, and an
              intelligent duplicate-file cleaner into one lightweight desktop app. Whether
              you are protecting family photos, rescuing files from a corrupted drive, or
              reclaiming gigabytes of wasted storage, this 3-in-1 solution works locally
              and privately on your own computer — no cloud required.
            </p>

            <div id="backup-pro-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {backupProFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1NCXeU7kGKFdU6Nm8LcgIBtGOlRDLvoCH/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#backup-pro-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              3-in-1 backup + recovery + cleanup • Local & private • Lightweight
            </p>
          </Card>

          {/* AI Song Mashup Composer */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">AI Song Mashup Composer</h2>
                <p className="text-primary text-sm font-medium">Your Personal AI Music Studio</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Music className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Transform the way you create music. AI Song Mashup Composer blends creativity
              with cutting-edge AI to remove vocals, mix voices, build intelligent mashups,
              and even generate lyrics in your chosen language — all from a clean, easy-to-use
              desktop interface. Whether you are a professional musician, a content creator,
              or a passionate hobbyist, this is your personal studio for innovation, remixing,
              and musical exploration.
            </p>

            <div id="ai-song-mashup-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {aiSongMashupFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1YVOQ9cOAWIx4IybMfxk9oUP6YlPkABkq/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#ai-song-mashup-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Vocal removal • AI mashups • Lyric generation • Studio-quality export
            </p>
          </Card>

          {/* SignaScan Pro */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">SignaScan Pro</h2>
                <p className="text-primary text-sm font-medium">Handwritten Signature Verification Expert</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Fingerprint className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Empower your document authentication process with a specialized professional utility.
              SignaScan Pro combines advanced comparative analysis, precise similarity scoring, and
              comprehensive PDF reporting into one powerful desktop app. Whether you are verifying
              legal contracts, auditing financial documents, or investigating potential forgery,
              this expert solution works locally and privately on your own computer — no internet
              connection required.
            </p>

            <div id="signascan-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {signaScanFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1omM3eWAtMYVsMA5r-IOcniLvdgHe-Ovp/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#signascan-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Offline verification • GENUINE / FORGED verdicts • Exportable PDF reports
            </p>
          </Card>

          {/* MailReplyAssistant */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">MailReplyAssistant</h2>
                <p className="text-primary text-sm font-medium">Intelligent Offline Email Analyzer & Automator</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Streamline your inbox management with a specialized professional utility.
              MailReplyAssistant combines automated email harvesting, advanced attachment parsing,
              and local AI intent detection into one powerful desktop app. Whether you are generating
              professional drafts, auditing communications, or building a secure client archive,
              this intelligent solution works locally and privately — no external cloud or
              subscription required.
            </p>

            <div id="mailreply-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {mailReplyFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1qGpOnu0P4azJNaw0at4qKUkqLaOOvShc/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#mailreply-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Local IMAP archiving • AI intent detection • Auto-reply drafting
            </p>
          </Card>

          {/* WinRescueKit */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">WinRescueKit</h2>
                <p className="text-primary text-sm font-medium">Comprehensive System Recovery & Diagnostic Toolkit</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Wrench className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Safeguard your PC's health with a definitive professional utility. WinRescueKit
              combines advanced boot repair, complete system-image backups, and powerful hardware
              diagnostics into one versatile application. Whether you are rescuing files from a
              crashed OS, troubleshooting persistent Blue Screens, or optimizing performance, this
              all-in-one solution works locally from a live Windows environment or bootable USB —
              no active internet connection required.
            </p>

            <div id="winrescue-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {winRescueFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/11gsB3WqkxMxtdksyerhzE-6b7Pq20p9Y/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#winrescue-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Boot repair • System imaging • Hardware diagnostics • Malware defense
            </p>
          </Card>

          {/* MedGuide Reference */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">MedGuide Reference</h2>
                <p className="text-primary text-sm font-medium">Clinical Decision Support & Pharmacological Reference Expert</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Empower your clinical research and medical inquiries with a specialized professional utility.
              MedGuide Reference combines intelligent condition searching, comprehensive pharmaceutical profiling,
              and authoritative drug interaction analysis into one powerful desktop app. Whether you are reviewing
              treatment protocols, verifying active chemical compositions, or evaluating emergency toxicology
              guidelines, this clinical reference solution delivers clear, structured medical insights directly
              on your computer — drawing from a curated offline database supplemented by authoritative public sources.
            </p>

            <div id="medguide-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {medGuideFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1JD22rYz4MEDu6ve-V3a5TKK7Y4lr0rzX/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/19v2tswrKC6fJ-55S80du5Cym4jCfr5am/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Clinical reference • Drug interactions • PDF reports • Private & offline
            </p>
          </Card>

          {/* SpeakRight English Coach */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">SpeakRight English Coach</h2>
                <p className="text-primary text-sm font-medium">Interactive Spoken English & Grammar Fluency Coach</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Languages className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Elevate your English speaking confidence with a specialized professional utility.
              SpeakRight English Coach combines intelligent voice recognition, real-time grammar correction,
              and visual diagnostic reporting into one powerful desktop app. Whether you are polishing your
              conversational fluency, translating regional thoughts into natural English, or refining your
              pronunciation for professional communication, this interactive solution provides a private,
              judgment-free learning space right on your own computer.
            </p>

            <div id="speakright-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {speakRightFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1c-p5ddqIoi9kNeNpejhwB3mviz0ITF_N/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1huZ0L42J46eKHbowB_UN-ElPxzcjXZ49/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Voice recognition • Grammar correction • PDF reports • Local & private
            </p>
          </Card>

          {/* Income Tax Report Generator */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Income Tax Report Generator</h2>
                <p className="text-primary text-sm font-medium">Automated Tax Extraction • Regime Comparison • Discrepancy Analysis</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <FileSpreadsheet className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Take control of your tax planning with a specialized desktop utility designed for professionals and individuals alike. The Income Tax Report Generator transforms scattered financial documents into a clear, structured Excel analysis, ensuring accuracy, transparency, and confidence in your tax review.
            </p>

            <div id="income-tax-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {incomeTaxFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1ZqqD1r6Pc5Pgw_FFLASGx0OtqhDZqke9/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#income-tax-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Old vs New regime • Excel export • Local & private
            </p>
          </Card>

          {/* Autodeck */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Autodeck</h2>
                <p className="text-primary text-sm font-medium">AI-Powered Presentation & Document Summarization Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Presentation className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Turn raw text or dense PDFs into polished, professional slide decks in minutes. Autodeck blends automated slide generation, built-in voice narration, and smart summarization into one streamlined desktop tool built for everyday office productivity and confident communication.
            </p>

            <div id="autodeck-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {autodeckFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1MezD817ieZz6BMvVqUkq3-mx9cOAswqw/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1DbvI_jhA78s7yM8AEeYoyhEWhkSeDfX1/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Text or PDF input • Voice narration • Instant PowerPoint export
            </p>
          </Card>

          {/* DocMind AI */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">DocMind AI</h2>
                <p className="text-primary text-sm font-medium">AI-Driven Document Intelligence & Presentation Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              One document in, a dozen useful outputs out. DocMind AI turns any PDF or DOC into polished presentations, executive summaries, cited Q&A, structured datasets and financial insight — enriched with 30+ language translation and lifelike audio narration for your whole team.
            </p>

            <div id="docmind-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {docMindFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1mcBVjvVISA1xCuiY-87IeffW4fv1Vn3e/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1a-grFupBk1tAmePP4804vcgOkNb18xbq/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Slides & summaries • Cited Q&A • 30+ languages
            </p>
          </Card>

          {/* Smartdost AI */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Smartdost AI</h2>
                <p className="text-primary text-sm font-medium">AI-Driven Product Price Finder & Comparison Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <ShoppingCart className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Describe what you want to buy — Smartdost AI does the shopping around. It scans Indian e-commerce and retail sites, ranks every option by price, charts the market spread, and hands you a shareable PDF report so you always pay the right price.
            </p>

            <div id="smartdost-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {smartdostFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1_JqaJZ7anAN3cDG6XjRKszF4NVxrrh-6/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1n4dAJbn-7SbUiHtH4es-XCmc4FCyCuGy/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Indian market focus • Price graph • PDF report
            </p>
          </Card>

          {/* FloorPlan AI */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">FloorPlan AI</h2>
                <p className="text-primary text-sm font-medium">AI-Driven Floor Plan & 3D Visualization Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Building2 className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Speak or type your brief and watch a building take shape. FloorPlan AI converts plot area and plain-language requirements into accurate layouts and interactive 3D views, with adjustable interiors, sectional cutaways, and export straight to PDF or AutoCAD.
            </p>

            <div id="floorplan-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {floorPlanFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1_JqaJZ7anAN3cDG6XjRKszF4NVxrrh-6/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1tRUDPifs3K25da14QYhW_QWH1KVbcs8u/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Voice or text input • 3D views • PDF & AutoCAD export
            </p>
          </Card>

          {/* QuotationBuilder */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">QuotationBuilder</h2>
                <p className="text-primary text-sm font-medium">AI-Assisted Quotation Management & Bidding Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <ClipboardList className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              A complete, GST-compliant quotation desk for the Indian market. QuotationBuilder walks you from product specification to searched documents, structured quotations, detailed estimation, and finished bid papers — all tracked in one organised workspace.
            </p>

            <div id="quotationbuilder-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {quotationBuilderFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1GQJ4ZRccfIvBTC5RcQqx92kGWOnOcJVX/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#quotationbuilder-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              GST-compliant • BOQ & estimation • Bid documents
            </p>
          </Card>

          {/* WebForge AI */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">WebForge AI</h2>
                <p className="text-primary text-sm font-medium">AI-Driven Text-to-Webpage Conversion Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Globe className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Write a paragraph, get a website. WebForge AI turns plain text into a polished, theme-styled webpage you can download locally or publish straight to a fresh GitHub repository — no code, no deployment headaches.
            </p>

            <div id="webforge-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {webForgeFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1GQJ4ZRccfIvBTC5RcQqx92kGWOnOcJVX/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1yQvOS4Y4O6g2Zx34BVUp-dNLCT2a9-tj/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Text to webpage • Theme options • GitHub publishing
            </p>
          </Card>

          {/* STEM Engine */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">STEM Engine</h2>
                <p className="text-primary text-sm font-medium">Computational Knowledge Engine for Science & Mathematics</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Atom className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Empower scientific research, engineering analysis, and academic problem-solving with
              this advanced computational application. STEM Engine transforms text or image inputs
              into precise, step-by-step solutions across multiple disciplines.
            </p>

            <div id="stem-engine-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {stemEngineFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1Snp10Th15CDGnICCz3-ZdOv5b580frJ9/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#stem-engine-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Science • Math • Engineering • Free download
            </p>
          </Card>

          {/* MediaForge */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">MediaForge</h2>
                <p className="text-primary text-sm font-medium">Universal Video Downloader & Audio Extraction Suite</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Clapperboard className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Empower seamless video saving, pristine audio extraction, and bulk media archiving with
              this advanced desktop application. MediaForge downloads high-definition media up to 4K and 8K,
              pulls high-bitrate audio tracks, and queues complete playlists and channels from YouTube,
              Facebook, Instagram, Vimeo, SoundCloud, Twitch, and over a thousand other supported platforms.
            </p>

            <div id="mediaforge-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {mediaForgeFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1Snp10Th15CDGnICCz3-ZdOv5b580frJ9/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1UfHnoAqq3gI9a87ZNOHW0Yr9GBT0tHHB/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="#mediaforge-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              4K/8K video • Audio extraction • Batch playlists • 1000+ platforms
            </p>
          </Card>

          {/* Sentiment AI */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Sentiment AI</h2>
                <p className="text-primary text-sm font-medium">AI-Powered Sentiment Analysis & Opinion Mining Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Smile className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Understand what people really feel. Sentiment AI scans reviews, comments, social posts, and feedback to reveal tone, emotion, and opinion trends — then packages everything into clear, shareable PDF reports.
            </p>

            <div id="sentiment-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {sentimentFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1U98oItHtRHg0mXzIyAT31sRrydIWplXJ/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1U98oItHtRHg0mXzIyAT31sRrydIWplXJ/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Reviews • Social posts • PDF reports • Local & private
            </p>
          </Card>

          {/* Pictory AI */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Pictory AI</h2>
                <p className="text-primary text-sm font-medium">AI-Driven Visual Storytelling & Video Creation Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Image className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Turn text into compelling videos without touching a timeline. Pictory AI matches your script with scenes, voiceovers, captions, and music, then exports platform-ready videos for marketing, education, and social content.
            </p>

            <div id="pictory-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {pictoryFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1RNSbjcRestYR0cRC410lZrFIrAuJWXKi/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1RNSbjcRestYR0cRC410lZrFIrAuJWXKi/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Text to video • Auto captions • Multi-platform export
            </p>
          </Card>

          {/* Nativeforge AI */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Nativeforge AI</h2>
                <p className="text-primary text-sm font-medium">AI-Powered Native App Builder & Code Generator Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Smartphone className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Describe the app you need and Nativeforge AI builds real installable applications for mobile and desktop. From UI layout to cross-platform binaries, it accelerates prototyping and delivery without writing code by hand.
            </p>

            <div id="nativeforge-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {nativeforgeFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1SzdUvMBXP39T8eYv4Mq9Q0GaFPvkrrTF/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1SzdUvMBXP39T8eYv4Mq9Q0GaFPvkrrTF/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Text to native app • Cross-platform • Offline-first
            </p>
          </Card>

          {/* Inkforge AI */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">Inkforge AI</h2>
                <p className="text-primary text-sm font-medium">AI-Assisted Document Writing & Drafting Utility</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <PenTool className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Write faster and clearer with an AI drafting partner. Inkforge AI helps you compose, rewrite, and polish documents across formats and tones — from formal reports to creative copy — while keeping every file local and private.
            </p>

            <div id="inkforge-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {inkforgeFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/11lJqdgZ80r3WYhyQUkFKf62ebjaqZ4Np/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/1VB_KuhDctOcEn7MB6NuS7b4ZEf9jC1D8/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Draft • Rewrite • Templates • Local & private
            </p>
          </Card>

          {/* HotelFlex PMS */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">HotelFlex PMS</h2>
                <p className="text-primary text-sm font-medium">Comprehensive Hospitality Management Suite</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Hotel className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Empower seamless property operations, advanced revenue management, and global distribution
              with this complete desktop Property Management System. HotelFlex PMS consolidates front-office
              tasks, point-of-sale operations, automated pricing, and guest reputation management into a
              single, offline-first application for hotels, resorts, and vacation rentals.
            </p>

            <div id="hotelflex-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {hotelFlexFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1XuXp3O-N-RhRXQAp32FNIyaInuQs3z6z/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a
                href="https://drive.google.com/file/d/14v_7thoRPB1Fq4UHcXZRrkE-iuTOoFfA/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Front office • POS • Channel manager • Night audit
            </p>
          </Card>

          {/* MacForge */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">MacForge</h2>
                <p className="text-primary text-sm font-medium">Remote macOS Application Builder & PyInstaller Cloud Packaging Suite</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Laptop className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Turn any folder of Python source code on Windows into a native, standalone macOS application
              bundle — without owning a Mac, installing Git, or typing a single command. MacForge uploads your
              source, provisions a dedicated macOS runner in the cloud, manages the full compilation lifecycle,
              and streams the finished .app bundle straight back into your project's local dist folder.
            </p>

            <div id="macforge-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {macForgeFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1xH93Hr2cPIzpC9eAXQXU7GHlUsN8Espg/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
             
              <a
                href="https://drive.google.com/file/d/1sCux4dSpk_gMZbXS_t8MkqAeJfDGVV4M/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Cloud macOS runners • arm64 & x86_64 • Spec auto-fix • Live build logs
            </p>
          </Card>

          {/* DataForge AI */}
          <Card className="bg-gradient-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow p-8 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-1">DataForge AI</h2>
                <p className="text-primary text-sm font-medium">Spreadsheet Automation, Anomaly Detection & Conversational Analytics</p>
              </div>
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              An advanced analytics workstation for effortless spreadsheet manipulation, automated data quality
              audits, and conversational business intelligence. DataForge AI turns plain-English prompts into
              precise Excel and Google Sheets formulas, applies machine learning to catch anomalies and outliers,
              runs live statistical computations, and compiles executive-ready reports from local and cloud datasets.
            </p>

            <div id="dataforge-features" className="space-y-2 mb-6 flex-grow scroll-mt-24">
              {dataForgeFeatures.map((f, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://drive.google.com/file/d/1suZQREeyQh42rif1FqXq_BKlirLvRT-S/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </a>
              <a href="#dataforge-features" className="flex-1">
                <Button variant="outline" size="lg" className="w-full group">
                  <Info className="w-4 h-4" />
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-3">
              Formula generation • ML anomaly detection • Chat with your data • PDF & Excel reports
            </p>
          </Card>
        </div>

        <Dialog
          open={activeDescription !== null}
          onOpenChange={(open) => {
            if (!open) setActiveDescription(null);
          }}
        >
          <DialogContent className="flex max-h-[85vh] flex-col overflow-hidden sm:max-w-2xl">
            <DialogHeader className="shrink-0 pr-8">
              <DialogTitle>{activeDescription?.title} — app description</DialogTitle>
            </DialogHeader>
            <div className="min-h-0 flex-1 overflow-y-auto whitespace-pre-line pr-2 text-sm leading-6 text-muted-foreground">
              {activeDescription?.content}
            </div>
          </DialogContent>
        </Dialog>

        <div className="max-w-4xl mx-auto mt-12 text-center">
          <p className="text-base md:text-lg font-medium text-foreground bg-muted/50 rounded-xl py-4 px-6 border border-border">
            No installation needed — just double-click to run.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SoftwareUtilities;
