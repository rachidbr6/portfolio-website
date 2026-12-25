export interface ProjectShot {
    src: string;
    thumb: string;
    width: number;
    height: number;
    caption: string;
}

export interface Project {
    id: number;
    title: string;
    category: string;
    technologies: string;
    image: string;
    description: string;
    link: string;
    video?: string;
    /** Screenshots shown in the project pop-up, in order. */
    gallery?: ProjectShot[];
    /** Short disclaimer shown under the gallery (e.g. demo data). */
    galleryNote?: string;
    /** Text of the pop-up's GitHub button, when "View code on GitHub" isn't accurate. "on GitHub" is added for screen readers if it isn't named. */
    linkLabel?: string;
}

/** Builds a gallery from /public/images/projects/<slug>/NN.webp (+ thumbs/NN.webp). */
const shots = (slug: string, items: [number, number, string][]): ProjectShot[] =>
    items.map(([width, height, caption], i) => {
        const file = `${String(i + 1).padStart(2, "0")}.webp`;
        return {
            src: `/images/projects/${slug}/${file}`,
            thumb: `/images/projects/${slug}/thumbs/${file}`,
            width,
            height,
            caption,
        };
    });

export const config = {
    developer: {
        name: "Rachid",
        fullName: "Rachid Bourjila",
        title: "Head of Forward Deployed Engineering",
        tagline: "Software Engineering → Project Management → AI Deployment",
        description: "Forward-deployed engineer blending business-process thinking with hands-on AI engineering: deploying AI agents, automation and RAG pipelines on top of IoT and cloud infrastructure, and making sure organizations actually adopt them."
    },
    social: {
        github: "rachidbr6",
        email: "rachid.bourjila13@gmail.com",
        location: "Nancy, France"
    },
    about: {
        title: "About Me",
        description: "I started as a software engineer, moved into project management, and landed somewhere more useful: the person who reads how a business actually runs and knows how to deploy AI inside it.\n\nSoftware engineering at Mines Rabat taught me how systems get built. Running AI deployment projects taught me the harder lesson: the model was never the hard part, getting an organization to change around it was. So I built both sides: the workflow read of an IT consultant, and the hands-on engineering, from AI agents and automations to RAG pipelines, running on the IoT and cloud infrastructure underneath.\n\nThat combination is the whole method: analyze the need, design the solution, secure it properly, then track adoption until the performance gain actually holds. Technology nobody uses isn't a solution, it's a line item.",
        profiles: ["IT Consultant Mindset", "AI Engineer"],
        competencies: ["Business Process", "Data", "AI Engineering", "AI Transformation"]
    },
    experiences: [
        {
            position: "AI Deployment Project Manager",
            company: "CPAM de Meurthe-et-Moselle",
            period: "Now",
            location: "Meurthe-et-Moselle, France",
            description: "A portfolio of over 100 generative AI use cases, a 620 person organization, and health data rules that decide the architecture before anyone writes a line of code. The interesting problem is not the models. It is getting people to use them.",
            responsibilities: [],
            technologies: ["Generative AI", "Change Management", "Health Data Compliance"]
        },
        {
            position: "Digitalization & Industrial AI Intern",
            company: "OCP Group — Maintenance Department",
            period: "2025",
            location: "Morocco",
            description: "Deployed an end-to-end IoT pipeline (sensors → MQTT → InfluxDB → real-time dashboards) and applied machine learning to detect equipment anomalies before failure.",
            responsibilities: [
                "Deployed an IoT pipeline: temperature, vibration and pressure sensors → MQTT broker → InfluxDB → real-time dashboards",
                "Built Python scripts for automated sensor data processing and anomaly detection with Isolation Forest",
                "Shipped Power BI dashboards for TRS/OEE indicators, cutting analysis time by 40% for maintenance teams",
                "Drove continuous improvement (TPM): 5 Whys and Ishikawa root-cause analysis, technical procedure write-ups"
            ],
            technologies: ["Python", "IoT", "MQTT", "InfluxDB", "Power BI", "Isolation Forest", "TPM"]
        },
        {
            position: "Web Development & Technical Support Intern",
            company: "RAMSA",
            period: "2024",
            location: "Agadir, Morocco",
            description: "Built a full-stack leave management application with a built-in HR chatbot, digitalizing RAMSA's leave request workflow.",
            responsibilities: [
                "Built a leave management web app (PHP, MySQL, Bootstrap, AJAX) with hierarchical approval: department head → division head → HR",
                "Built a chatbot embedded in the employee dashboard answering policy/procedure questions with no external API dependency",
                "Wrote functional documentation and trained end users"
            ],
            technologies: ["PHP", "MySQL", "Bootstrap", "AJAX"]
        },
        {
            position: "Engineering Degree — Systems Engineering & Innovation",
            company: "ENSGSI, INP Nancy",
            period: "2025 - 2027",
            location: "Nancy, France",
            description: "Double-degree engineering program focused on systems engineering, innovation and industrial digitalization.",
            responsibilities: [],
            technologies: ["Systems Engineering", "Innovation", "Digitalization"]
        },
        {
            position: "Engineering Degree — Computer Engineering",
            company: "Mines Rabat",
            period: "2023 - 2025",
            location: "Rabat, Morocco",
            description: "Engineering degree in computer engineering, alongside the double-degree program at ENSGSI Nancy.",
            responsibilities: [],
            technologies: ["Computer Engineering", "Software", "Algorithms"]
        },
        {
            position: "CPGE MPSI / MP — Preparatory Classes",
            company: "Classes Préparatoires",
            period: "2021 - 2023",
            location: "Morocco",
            description: "Intensive preparatory classes in mathematics and physics for competitive entry into engineering schools.",
            responsibilities: [],
            technologies: ["Mathematics", "Physics"]
        }
    ],
    projects: [
        {
            id: 2,
            title: "Predictive Maintenance — OCP Group",
            category: "Industrial IoT / AI",
            technologies: "MQTT, InfluxDB, Power BI, Isolation Forest, MCP Protocol",
            image: "/images/OCPPredictiveMaintenance.jpg",
            description: "PFE internship at OCP Group: an IoT pipeline (sensors → MQTT → InfluxDB → Power BI) with anomaly detection, plus an MCP server connecting LLMs to vibration-analysis tools (FFT, bearing defects, remaining life estimation).",
            link: "https://github.com/rachidbr6/Maintenance-pr-dictive-IA",
            gallery: shots("ocp", [
                [1920, 1055, "Power BI maintenance dashboard: OEE, unplanned stops, RMS vibration trend per pump and the latest Isolation Forest anomalies"],
                [1920, 1080, "Vibration diagnosis: healthy vs. outer-race (BPFO) fault signal and its envelope spectrum with the defect harmonics (synthetic signal)"],
                [1920, 1200, "diagnose.py: bearing-fault diagnosis from the command line, from time-domain indicators to matched envelope peaks"],
            ]),
            galleryNote: "Signals and figures are synthetic: no OCP data is shown."
        },
        {
            id: 6,
            title: "Ultron — Personal AI Assistant",
            category: "AI / Voice Assistant",
            technologies: "Python, CustomTkinter, Groq LLM, MediaPipe, OpenGL, Chronos-2",
            image: "/images/Ultron.jpg",
            description: "A personal AI desktop assistant: voice commands with a wake word, a neon command center, webcam gesture control of a 3D news hologram, markets with AI price forecasts, plus money, training, weather and music pages.",
            link: "https://github.com/rachidbr6/Ultron-Smart-AI-assistant-",
            linkLabel: "View the first prototype",
            gallery: shots("ultron", [
                [1600, 1000, "Command center: plasma core, today's tasks, weather, headlines, Spotify and live system vitals"],
                [1600, 1000, "Gesture Lab: webcam hand tracking turns and zooms VISION, a 3D hologram of news topics, rendered on-device"],
                [1600, 1000, "Markets: crypto, metals, stocks and AI companies with live prices, momentum scores, fear & greed and a portfolio"],
                [1600, 1000, "AI forecast: Chronos-2 range and Kronos candle path for the next 24 candles, scored against a no-change baseline"],
                [1600, 1000, "Money: salary, fixed expenses, savings and spending, plus a wishlist that says when each item is affordable"],
                [1600, 1000, "Training: the weekly programme, logged sets with progression hints, body check-ins and a live muscle map"],
                [1600, 1000, "Weather: live conditions, the next 24 hours, a 7-day forecast, sun and moon, and air quality"],
                [1600, 1000, "Music: a Spotify hub with now playing, the queue, devices and playlists"],
                [1600, 1000, "News briefing: French and AI headlines straight from the newsrooms' RSS feeds"],
            ]),
            galleryNote: "The latest version, not public yet, running on example data: tasks, money, portfolio, training, music and location are made up. The GitHub link opens the first prototype."
        },
        {
            id: 7,
            title: "Victorian Library",
            category: "Personal Project / Web App",
            technologies: "Catalog, Search, Tags, Reading Log",
            image: "/images/VictorianLibrary.jpg",
            description: "A personal book library app with a Victorian, card-catalog aesthetic — search, tag and track what you've read through a dedicated reading log.",
            link: "https://github.com/rachidbr6/Victolibrary-",
            gallery: shots("victolibrary", [
                [1920, 1200, "Home: reading stats, a 'continue reading' card and the personal shelf"],
                [1920, 1200, "The shelf: filter by status (reading, to read, finished, favourites), search and sort"],
                [1920, 1200, "Built-in reader with page navigation, zoom and reading progress"],
                [1920, 1200, "Add books: search 70,000+ public-domain classics from Project Gutenberg, import files or add them manually"],
                [1920, 1200, "Book sheet: edit metadata, find a cover, track pages and mark a book as finished"],
            ])
        },
        {
            id: 1,
            title: "Industrial AI Assistant",
            category: "AI / IoT",
            technologies: "Python, FastAPI, Isolation Forest, Groq LLM agent, ISA-18.2 alarms",
            image: "/images/IndustrialAIAssistant.jpg",
            description: "Predictive monitoring of a simulated workshop's pump, compressor, conveyor and fan. Normal-behaviour models and an Isolation Forest flag drifts a median 47 min before the classic limit alarm, catching 239 of 240 simulated faults; an expert engine, or an optional LLM agent, then diagnoses the cause and prefills the work order.",
            link: "https://github.com/rachidbr6/Assistant-IA-Industriel-Syst-me-de-Surveillance-Pr-dictive",
            gallery: shots("industrial-ai-assistant", [
                [1600, 1000, "Plant overview: each machine's readings against the normal range the model predicts, its health index, time left before the critical level, and the shift log"],
                [1600, 1000, "Machine view: every trend inside its predicted normal band (±3σ), next to the classic alarm limit; a worn bearing shows up well before vibration reaches that limit"],
                [1600, 1000, "The extraction fan after a handled incident: its clogged filters were flagged 51 min before the airflow alarm, repaired through a work order, and every reading is back inside its normal band"],
                [1600, 1000, "Diagnosis: likely causes ranked with the evidence behind them, urgency and intervention window, recommended actions and spare parts"],
                [1600, 1000, "Work orders: created in one click from a diagnosis, then tracked from planning to closure"],
                [1600, 1000, "Alarm log: priorities and acknowledgement, with early alarms from the behaviour model next to the fixed sensor limits"],
                [1600, 1000, "How well it works: on 240 simulated faults it never saw, 239 caught, a median 47 min ahead of the limit alarm, the right cause first 95% of the time"],
            ]),
            galleryNote: "The plant and its sensors are simulated. The diagnoses shown come from the offline expert engine; the LLM agent needs a Groq key."
        },
        {
            id: 3,
            title: "Visual Defect Detection",
            category: "Computer Vision",
            technologies: "Python, PyTorch, PatchCore, FastAPI, OpenCV, ONNX",
            image: "/images/VisualDefectDetection.jpg",
            description: "Inspection station that learns from good parts only: PatchCore on MVTec AD (screws, metal nuts, cables, wood) outlines each defect on an anomaly map and rejects the part above a control-chart threshold. Image AUROC 0.983, 92.8% of defective parts caught, 0.29 s per part on a laptop CPU.",
            link: "https://github.com/rachidbr6/D-tection-de-D-fauts-Visuels-en-Production-Industrielle",
            gallery: shots("defect-detection", [
                [1600, 1000, "Inspection station: a cable rejected for a bent wire; the anomaly map outlines the zone and the score, 3.96 against a 2.57 threshold, joins the control chart"],
                [1600, 1000, "A screw rejected for a scratched neck, the verdict checked against the test-set label, with live counters and median latency"],
                [1600, 1000, "A bent metal nut: score 2.78 against a 2.28 threshold learned from good parts only"],
                [1600, 1000, "Results on the MVTec AD test set, never used for training or for setting the threshold: image AUROC, defect localization, catch rate and inspection time, per product"],
                [1600, 1000, "One product in detail (cable): score distributions, decisions at the threshold, ROC curve and catch rate per defect type"],
                [1600, 1000, "How the station decides: learn what good parts look like, compare every zone to that memory, decide with a control-chart threshold; plus the data and known limits"],
            ]),
            galleryNote: "Part images: MVTec AD, MVTec Software GmbH, CC BY-NC-SA 4.0. All results are measured on its test set."
        },
        {
            id: 4,
            title: "RAMSA — Leave Management & Chatbot",
            category: "Full-Stack / Web",
            technologies: "PHP, MySQL, Bootstrap, AJAX",
            image: "/images/RAMSA.jpg",
            description: "Leave management platform with hierarchical approval workflow, plus a built-in chatbot answering HR policy questions with no external API dependency.",
            link: "https://github.com/rachidbr6/Gestion-cong-s-Chatbot",
            gallery: shots("ramsa", [
                [1920, 1080, "Sign-in page"],
                [1920, 1080, "Employee space: leave balance, new request form and leave history"],
                [1920, 1080, "Service manager: first-level approval of pending requests"],
                [1920, 1080, "HR dashboard: final validation of leave requests"],
                [1920, 1080, "HR: employee directory and roles"],
                [700, 580, "Built-in leave assistant: answers policy questions and shows the employee's balance"],
            ]),
            galleryNote: "Demo database with fictional employees."
        },
        {
            id: 5,
            title: "Agronov — The Farmer in 2035 with AI",
            category: "Group Project / Foresight",
            technologies: "Power BI, Field Research, Strategic Foresight",
            image: "/images/Agronov.jpg",
            description: "ENSGSI group project for AgrOnov: exploring how AI will reshape farming by 2035 through farmer interviews, prospective scenarios and a strategic roadmap.",
            link: "https://github.com/rachidbr6/farmer-in-2035-with-AI",
            gallery: shots("agronov", [
                [1435, 807, "Power BI overview: farms, average age, AgTech market, AI gain per hectare and digital adoption by sector"],
                [967, 792, "Portrait of French agriculture: income by sector and farms by region"],
                [1426, 820, "AI and AgTech: investment by country, AI adoption by technology, gains per AI use case and a world map of 2023 AgTech investment"],
                [967, 792, "Barriers to adoption: what holds farmers back, and the urban vs. rural connectivity gap"],
            ])
        }
    ] as Project[],
    certifications: [
        {
            title: "IBM — Deep Learning & Neural Networks with Keras",
            issuer: "IBM · Coursera",
            date: "August 2025",
            logo: "/images/certificates/ibm-logo.png",
            image: "/images/certificates/ibm-deep-learning-keras.jpg",
            verifyUrl: "https://coursera.org/verify/79049TYEBL3F"
        },
        {
            title: "Harvard University — Introduction to Computer Science",
            issuer: "CS50x · Harvard",
            date: "2025",
            logo: "/images/certificates/harvard-logo.png",
            image: "/images/certificates/harvard-cs50x.webp",
            verifyUrl: "https://cs50.harvard.edu/certificates/c8460a4e-a727-433e-8852-9090e6016434"
        }
    ],
    contact: {
        email: "rachid.bourjila13@gmail.com",
        github: "https://github.com/rachidbr6",
        linkedin: "https://www.linkedin.com/in/rachid-b-936085294/",
        x: "https://x.com/RachidRjh"
    },
    skills: [
        {
            title: "ANALYZE",
            description: "Business & needs diagnostics",
            details: "Mapping how the business actually works before touching any technology: process walkthroughs, stakeholder interviews, and separating where AI would genuinely move the needle from where it would just be noise.",
            tools: ["Process Mapping", "Stakeholder Interviews", "Workflow Analysis", "Requirements Engineering", "Gap Analysis"]
        },
        {
            title: "DESIGN",
            description: "AI agents, automation & RAG",
            details: "Turning a validated need into a concrete solution: AI agents for decision support, automations that remove manual steps, and RAG pipelines that put company knowledge in the loop instead of a static chatbot, running on the IoT and cloud infrastructure that feeds them.",
            tools: ["LLM Agents", "RAG Pipelines", "Workflow Automation", "LangChain", "Vector Databases", "Python", "FastAPI"]
        },
        {
            title: "SECURE",
            description: "Security & compliance by design",
            details: "AI deployed inside a company touches real data and real decisions. Access control, data governance and compliance review are built in from the start, not bolted on after an incident.",
            tools: ["Access Control", "Data Governance", "GDPR", "Risk Assessment", "Audit Trails"]
        },
        {
            title: "ADOPT",
            description: "Evaluation & adoption at scale",
            details: "A model that works in a notebook and a tool teams actually use every day are two different problems. Tracking adoption KPIs, running feedback loops, and iterating until the performance gain is real and sustained.",
            tools: ["Adoption KPIs", "A/B Evaluation", "Power BI", "Feedback Loops", "Change Management"]
        }
    ]
};
