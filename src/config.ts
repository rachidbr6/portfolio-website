interface Project {
    id: number;
    title: string;
    category: string;
    technologies: string;
    image: string;
    description: string;
    link: string;
    video?: string;
}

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
            link: "https://github.com/rachidbr6/Maintenance-pr-dictive-IA"
        },
        {
            id: 6,
            title: "Ultron — Personal AI Assistant",
            category: "AI / Voice Assistant",
            technologies: "Python, Speech Recognition, Wake Word Detection, Email API",
            image: "/images/Ultron.jpg",
            description: "A personal voice-activated assistant: wake-word activation, reads and triages emails, runs simple tasks, and controls the laptop hands-free.",
            link: "https://github.com/rachidbr6/Ultron-Smart-AI-assistant-"
        },
        {
            id: 7,
            title: "Victorian Library",
            category: "Personal Project / Web App",
            technologies: "Catalog, Search, Tags, Reading Log",
            image: "/images/VictorianLibrary.jpg",
            description: "A personal book library app with a Victorian, card-catalog aesthetic — search, tag and track what you've read through a dedicated reading log.",
            link: "https://github.com/rachidbr6/Victolibrary-"
        },
        {
            id: 1,
            title: "Industrial AI Assistant",
            category: "AI / IoT",
            technologies: "Python, Isolation Forest, Groq API (Llama 3.3), FastAPI",
            image: "/images/IndustrialAIAssistant.jpg",
            description: "Predictive monitoring system: simulated IoT data, unsupervised anomaly detection, and an LLM agent writing natural-language diagnostics. Exposed through a 3-tab FastAPI dashboard — under 3s latency, ~95% anomaly detection.",
            link: "https://github.com/rachidbr6/Assistant-IA-Industriel-Syst-me-de-Surveillance-Pr-dictive"
        },
        {
            id: 3,
            title: "Visual Defect Detection",
            category: "Computer Vision",
            technologies: "Python, EfficientNetB0, ONNX, TensorRT, OpenCV",
            image: "/images/VisualDefectDetection.jpg",
            description: "Computer vision system classifying conforming vs. defective parts (MVTec AD dataset). Fine-tuned EfficientNetB0, deployed on Jetson Nano via TensorRT with real-time OpenCV line simulation — 96.5% accuracy, 97.1% recall.",
            link: "https://github.com/rachidbr6/D-tection-de-D-fauts-Visuels-en-Production-Industrielle"
        },
        {
            id: 4,
            title: "RAMSA — Leave Management & Chatbot",
            category: "Full-Stack / Web",
            technologies: "PHP, MySQL, Bootstrap, AJAX",
            image: "/images/RAMSA.jpg",
            description: "Leave management platform with hierarchical approval workflow, plus a built-in chatbot answering HR policy questions with no external API dependency.",
            link: "https://github.com/rachidbr6/Gestion-cong-s-Chatbot"
        },
        {
            id: 5,
            title: "Agronov — The Farmer in 2035 with AI",
            category: "Group Project / Foresight",
            technologies: "Power BI, Field Research, Strategic Foresight",
            image: "/images/Agronov.jpg",
            description: "ENSGSI group project for AgrOnov: exploring how AI will reshape farming by 2035 through farmer interviews, prospective scenarios and a strategic roadmap.",
            link: "https://github.com/rachidbr6/farmer-in-2035-with-AI"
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
