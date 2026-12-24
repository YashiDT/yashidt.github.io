// Each entry supplies a card, a story and optional media.
// A demo uses video: {src, poster, captions, label}. A screenshot uses image: {src, alt}.
const profile = {
  photo: "media/yashi-sticker.png",
  cover: "media/cover.webp",
  resume: "media/Yashideep_Thapa_FDPM.pdf",
  linkedin: "https://www.linkedin.com/in/yashideep-thapa-b249111a8/",
  email: "yashideep16@gmail.com"
};

const stories = [
  {
    "id": "studio",
    "title": "Nexoraa AI Studio",
    "kind": "Enterprise AI",
    "icon": "screen",
    "color": "lav",
    "topics": [
      "AI"
    ],
    "role": "I worked with engineers on a builder that turns business procedures into workflows for AI agents.",
    "result": "I designed two ways to read results and controls for exporting and sharing them.",
    "featured": true,
    "organization": "Nexoraa AI",
    "audiences": [
      "Enterprise"
    ],
    "type": "Product design",
    "tags": [
      "Agentic AI",
      "AI Agents",
      "Multi-agent Orchestration",
      "Workflow Automation",
      "Enterprise Software",
      "Workflow Builders"
    ],
    "brief": [
      "Operations teams use written procedures to coordinate work across people and AI agents.",
      "Studio returned raw JSON. Clients struggled to read the results, while engineers needed the full execution trace.",
      "I worked with Engineering on the workflow builder and designed its results interface. After 15+ interviews, I split it into a plain-language view and a technical view of the same run.",
      "We refined the pre-launch product with 12+ internal testers. Teams could choose what to display, limit exports by role and share watermarked results."
    ]
  },
  {
    "id": "aquasense",
    "title": "AquaSense",
    "kind": "Connected wearable",
    "icon": "drop",
    "color": "mint",
    "topics": [
      "IoT",
      "Healthcare"
    ],
    "role": "I co-developed a wearable for monitoring hydration during heat exposure.",
    "result": "A prototype connecting skin-sensor readings to alerts and automatic shade.",
    "featured": true,
    "link": [
      "Read the team paper",
      "media/aquasense.pdf"
    ],
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Consumer"
    ],
    "type": "Product design",
    "status": "Prototype",
    "tags": [
      "Wearables",
      "Internet of Things (IoT)",
      "Hydration",
      "Heat Stress",
      "Biosensors",
      "Real-time Alerts",
      "Automated Intervention"
    ],
    "brief": [
      "Outdoor workers spend long stretches in the heat.",
      "A person absorbed in a task may miss a cue to take a break.",
      "I co-developed a wristband that reads changes in skin conductance. It sends a wireless signal to trigger an alert and open a motorized shade.",
      "We built a working shade prototype and documented it in a team paper. Estimating hydration reliably in outdoor conditions still needs field testing."
    ],
    "film": 3
  },
  {
    "id": "polly",
    "title": "Biomedical data on Polly",
    "kind": "Elucidata · Biocuration",
    "icon": "dna",
    "color": "pink",
    "topics": [
      "Healthcare",
      "AI"
    ],
    "role": "I owned data quality and curation across 10,000+ trials, studies, and datasets.",
    "result": "Curation turnaround fell 10–20% and retrieval time fell about 40%.",
    "featured": true,
    "organization": "Elucidata",
    "audiences": [
      "Enterprise",
      "Research & education"
    ],
    "type": "Data curation",
    "tags": [
      "Bioinformatics",
      "Biomedical Data",
      "Data Curation",
      "Ontology Mapping",
      "ML-ready Datasets",
      "Pharma R&D",
      "Data Scientists"
    ],
    "brief": [
      "Scientists used Polly to find studies they could analyze together.",
      "Different studies used different labels for the same concepts, making comparable records hard to find.",
      "At Elucidata, I built curation workflows with engineers and data scientists, standardized terminology and audited annotations across 10,000+ trials, studies and datasets.",
      "Our team reported approximately 99% data accuracy. Curation took 10–20% less time and retrieval time fell about 40%."
    ]
  },
  {
    "id": "fitsense",
    "title": "FitSense.AI",
    "kind": "Academic product project",
    "icon": "move",
    "color": "butter",
    "topics": [
      "AI",
      "Healthcare",
      "User research"
    ],
    "role": "I interviewed 25 gym-goers and designed a camera-based exercise coach.",
    "result": "We tested step-by-step form feedback with 9–11 users.",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Consumer"
    ],
    "type": "Product design",
    "tags": [
      "AI",
      "Fitness",
      "Computer Vision",
      "Pose Estimation",
      "Exercise-form Correction",
      "Injury Prevention",
      "Gym-goers"
    ],
    "status": "Design concept",
    "brief": [
      "I interviewed 25 gym-goers about exercising without a trainer beside them.",
      "Seeing a demonstration didn’t tell them how to correct their own posture. Repeating a movement with poor form was an injury concern.",
      "We tailored body-point tracking to gym exercises. Cameras and sensors track key joints as someone moves. I designed step-by-step cues that flag a form issue and show what to adjust mid-rep.",
      "We tested the guidance with 9–11 users. The goal was to help people practice with better form and reduce injury risk."
    ],
    "film": 5,
    "link": [
      "Lean canvas · PDF",
      "media/fitsense.pdf"
    ]
  },
  {
    "id": "teardowns",
    "title": "Airtable and n8n teardowns",
    "organization": "Nexoraa AI",
    "kind": "Product teardown",
    "topics": [
      "Product teardowns"
    ],
    "audiences": [
      "Enterprise"
    ],
    "type": "Product teardown",
    "role": "I compared workflow components, platform architecture, and features across Airtable and n8n.",
    "tags": [
      "Product Teardowns",
      "Workflow Automation",
      "No-code Tools",
      "Competitive Analysis",
      "Platform Architecture",
      "Feature Benchmarking"
    ],
    "icon": "search",
    "color": "lav",
    "result": "Two product teardowns covering workflow design and platform features.",
    "featured": true,
    "brief": [
      "I studied how Airtable and n8n help people assemble automations.",
      "What does each platform make easy or hard to connect?",
      "I compared the building blocks, features and underlying structure of both products.",
      "Two teardowns show how each tool guides users through building a workflow."
    ]
  },
  {
    "id": "growth",
    "title": "Search and answer-engine visibility",
    "kind": "Nexoraa AI",
    "icon": "chart",
    "color": "butter",
    "topics": [
      "Marketing",
      "AI"
    ],
    "role": "I researched 140+ industry terms to improve search and answer-engine visibility.",
    "result": "Answer-engine term coverage grew from 36% to 82.75%, with AI visibility up 22% in Brand Radar 2.0.",
    "organization": "Nexoraa AI",
    "audiences": [
      "Enterprise"
    ],
    "type": "Marketing & communications",
    "tags": [
      "Search Engine Optimization (SEO)",
      "Answer Engine Optimization (AEO)",
      "AI Search Visibility",
      "Keyword Research",
      "Content Strategy",
      "Brand Analytics"
    ],
    "question": "Which terms help buyers find Nexoraa through search and AI answers?"
  },
  {
    "id": "outputs",
    "title": "Studio output interface",
    "organization": "Nexoraa AI",
    "kind": "Product design",
    "topics": [
      "AI"
    ],
    "audiences": [
      "Enterprise"
    ],
    "type": "Product design",
    "role": "I designed a structured results interface with role-based viewing, exports, and client-safe sharing.",
    "tags": [
      "Enterprise UX",
      "AI Outputs",
      "Execution Traces",
      "Role-based Access",
      "Data Export",
      "Client-safe Sharing"
    ],
    "icon": "screen",
    "color": "lav",
    "result": "Configurable output, role-based exports, and watermarked results.",
    "question": "How can clients read and safely share results when the system returns raw JSON?"
  },
  {
    "id": "modes",
    "title": "Studio Simple/Technical mode",
    "organization": "Nexoraa AI",
    "kind": "Product design",
    "topics": [
      "AI",
      "User research"
    ],
    "audiences": [
      "Enterprise"
    ],
    "type": "Product design",
    "role": "I used interviews to design two ways to read the same workflow, one in plain language and one with technical detail.",
    "tags": [
      "AI Usability",
      "Plain Language",
      "Technical Users",
      "Nontechnical Users",
      "User Research",
      "Enterprise UX"
    ],
    "icon": "screen",
    "color": "lav",
    "result": "Two modes shaped by 15+ interviews and feedback from 12+ internal testers.",
    "question": "How can an operator and an engineer make sense of the same AI workflow?"
  },
  {
    "id": "onboarding",
    "title": "Studio onboarding wizard",
    "organization": "Nexoraa AI",
    "kind": "Product design",
    "topics": [
      "AI"
    ],
    "audiences": [
      "Enterprise"
    ],
    "type": "Product design",
    "status": "Proposal",
    "role": "I proposed a first-run experience to guide enterprise users through workspace setup.",
    "tags": [
      "User Onboarding",
      "Workspace Setup",
      "First-run Experience",
      "UX Writing",
      "Enterprise Users",
      "Interaction Design"
    ],
    "icon": "screen",
    "color": "lav",
    "result": "Proposal for a guided workspace setup wizard.",
    "question": "Where should a new enterprise user start when setting up a workspace?"
  },
  {
    "id": "nodes",
    "title": "Studio node catalog and expansion",
    "organization": "Nexoraa AI",
    "kind": "Product strategy",
    "topics": [
      "AI"
    ],
    "audiences": [
      "Enterprise"
    ],
    "type": "Product strategy",
    "status": "Proposal",
    "role": "I mapped workflow components and identified gaps to prioritize in a catalog expansion proposal.",
    "tags": [
      "Workflow Automation",
      "Workflow Components",
      "Capability Mapping",
      "Gap Analysis",
      "Product Prioritization",
      "Workflow Builders"
    ],
    "icon": "bulb",
    "color": "lav",
    "result": "An expansion proposal organized around gaps in the node catalog.",
    "question": "Which missing building blocks should the workflow team add first?"
  },
  {
    "id": "haluvance",
    "title": "Haluvance governance console",
    "kind": "Nexoraa AI · Governance",
    "icon": "book",
    "color": "lav",
    "topics": [
      "AI"
    ],
    "role": "I designed how teams catalogue actions and assign roles to versioned agent contracts.",
    "result": "Agent Contracts Plane interfaces and a pilot dashboard for active and expired contracts.",
    "organization": "Nexoraa AI",
    "audiences": [
      "Enterprise"
    ],
    "type": "Product design",
    "tags": [
      "AI Governance",
      "AI Agents",
      "Policy Enforcement",
      "Agent Contracts",
      "Role-based Access",
      "Risk Monitoring",
      "Governance Teams"
    ],
    "featured": true,
    "brief": [
      "Governance teams assign permissions to AI agents.",
      "Which actions can each agent take, and is its permission still active?",
      "I designed a catalog of actions and linked user roles to specific versions of agent contracts.",
      "The pilot dashboard separates active contracts from expired ones so reviewers can spot what needs attention."
    ]
  },
  {
    "id": "workflows",
    "title": "Enterprise SOP-to-agent workflows",
    "kind": "Nexoraa AI",
    "icon": "screen",
    "color": "mint",
    "topics": [
      "AI"
    ],
    "role": "I translated enterprise procedures into agent roles, rules, and human approval steps.",
    "result": "I tested the workflows with mock data and presented them in technical demos.",
    "organization": "Nexoraa AI",
    "audiences": [
      "Enterprise"
    ],
    "type": "Workflow automation",
    "status": "Run in client demos",
    "tags": [
      "Agentic AI",
      "Multi-agent Workflows",
      "Process Automation",
      "Standard Operating Procedures",
      "Human-in-the-loop Approvals",
      "Enterprise Operations"
    ],
    "brief": [
      "Enterprise teams wanted to explore automating written procedures.",
      "Which tasks could an agent handle and where should a person decide?",
      "I classified data, defined agent responsibilities and human checkpoints, then built end-to-end workflows in Nexoraa Studio with engineers.",
      "I tested them with mock data and presented the working flows in client demos."
    ]
  },
  {
    "id": "cash",
    "title": "Cash management workflows",
    "kind": "Enterprise AI",
    "icon": "chart",
    "color": "lav",
    "topics": [
      "AI",
      "Fintech"
    ],
    "type": "Workflow automation",
    "organization": "Nexoraa AI",
    "status": "Demo · Anonymized",
    "audiences": [
      "Enterprise"
    ],
    "role": "I mapped service planning and demand forecasting needs to agent responsibilities and human review points.",
    "result": "Workflow demo with mock data and an exception review step.",
    "tags": [
      "Cash Management",
      "Fintech",
      "Agentic AI",
      "SOP Analysis",
      "Forecasting",
      "Data Classification",
      "Data Layers",
      "Observability",
      "Human Review",
      "YAML",
      "Mock Data",
      "Scenario Testing"
    ],
    "brief": [
      "Cash management teams plan services around changing demand.",
      "How could automation support planning while people review exceptions?",
      "I worked with engineers on data classification, agent responsibilities and human approval points for service planning and demand forecasting.",
      "I tested the workflow with mock data and presented a technical demo."
    ]
  },
  {
    "id": "materials",
    "title": "Construction materials management",
    "kind": "Enterprise AI",
    "icon": "grid",
    "color": "butter",
    "topics": [
      "AI"
    ],
    "type": "Workflow automation",
    "organization": "Nexoraa AI",
    "status": "Demo · Anonymized",
    "audiences": [
      "Enterprise"
    ],
    "role": "I mapped material needs and staff responsibilities into an AI workflow with human review.",
    "result": "A demonstration of task coordination using fictional records.",
    "tags": [
      "Materials Management",
      "Agentic AI",
      "SOP Analysis",
      "Data Classification",
      "Data Layers",
      "Data Quality",
      "Observability",
      "Human Review",
      "YAML",
      "Multi-agent Orchestration",
      "Mock Data",
      "Scenario Testing",
      "Data Classification",
      "Human Review"
    ],
    "brief": [
      "Construction teams coordinate materials and staff.",
      "How should teams handle a change in material needs?",
      "I worked with engineers to classify information, define agent responsibilities and keep people in charge of exceptions.",
      "I built and tested a workflow using mock records and presented the coordination steps in a demo."
    ]
  },
  {
    "id": "ask",
    "title": "Ask Nexoraa",
    "kind": "Nexoraa AI · Website",
    "icon": "search",
    "color": "pink",
    "topics": [
      "AI",
      "Marketing"
    ],
    "role": "I designed a guidance layer that lets visitors select product language and ask for an explanation.",
    "result": "Contextual explanations, suggested questions, and follow-up prompts.",
    "organization": "Nexoraa AI",
    "audiences": [
      "Enterprise"
    ],
    "type": "Product design",
    "status": "Prototype",
    "tags": [
      "Conversational AI",
      "Chatbots",
      "Contextual Help",
      "Product Discovery",
      "Buyer Education",
      "Prospective Customers"
    ],
    "question": "What can a prospective customer do when a product term is unfamiliar?"
  },
  {
    "id": "discovery",
    "title": "Enterprise buyer and adoption research",
    "kind": "Nexoraa AI",
    "icon": "search",
    "color": "butter",
    "topics": [
      "AI",
      "User research"
    ],
    "role": "I interviewed 25+ clients and stakeholders and benchmarked 9+ competing platforms.",
    "result": "Three personas, empathy maps, and a shared direction for two engineering prototypes.",
    "organization": "Nexoraa AI",
    "audiences": [
      "Enterprise"
    ],
    "type": "User research",
    "tags": [
      "B2B User Research",
      "Buyer Personas",
      "AI Adoption",
      "Trust in AI",
      "Customer Journey Mapping",
      "Enterprise Buyers"
    ],
    "question": "What do enterprise buyers need to trust an AI product enough to try it?"
  },
  {
    "id": "intelligence",
    "title": "Competitive intelligence agent",
    "organization": "Nexoraa AI",
    "kind": "Product strategy",
    "topics": [
      "AI"
    ],
    "audiences": [
      "Enterprise"
    ],
    "type": "Product strategy",
    "status": "Agent design",
    "role": "I designed a market-tracking agent for competitor benchmarking, monitoring, and trend research.",
    "tags": [
      "Agentic AI",
      "Market Intelligence",
      "Competitor Benchmarking",
      "Automated Monitoring",
      "Trend Research",
      "Product Strategy"
    ],
    "icon": "bulb",
    "color": "lav",
    "result": "Agent design for tracking competitors and market trends.",
    "question": "How can a product team keep up with changes across competing platforms?"
  },
  {
    "id": "positioning",
    "title": "Website positioning and solutions pages",
    "organization": "Nexoraa AI",
    "kind": "Marketing & communications",
    "topics": [
      "Marketing",
      "AI"
    ],
    "audiences": [
      "Enterprise"
    ],
    "type": "Marketing & communications",
    "role": "I worked on how the site organizes enterprise use cases and helps buyers find relevant solutions, including finance operations.",
    "tags": [
      "Product Marketing",
      "Enterprise AI",
      "Information Architecture",
      "Use-case Taxonomy",
      "Finance Operations",
      "B2B Buyers"
    ],
    "icon": "sound",
    "color": "lav",
    "result": "A use-case taxonomy and proposed navigation for solution pages.",
    "question": "How can buyers find examples that relate to their own work?"
  },
  {
    "id": "amplitude",
    "title": "Website measurement with Amplitude",
    "organization": "Nexoraa AI",
    "kind": "Analytics",
    "topics": [
      "Marketing"
    ],
    "audiences": [
      "Enterprise"
    ],
    "type": "Analytics",
    "role": "I defined website engagement events and coordinated Amplitude tracking requirements with Engineering.",
    "tags": [
      "Product Analytics",
      "Amplitude",
      "Event Tracking",
      "Measurement Planning",
      "Website Engagement"
    ],
    "icon": "chart",
    "color": "lav",
    "result": "Event definitions for measuring website engagement.",
    "question": "Which visitor actions would tell us how people use the website?"
  },
  {
    "id": "whitepaper",
    "title": "Haluvance technical white paper",
    "organization": "Nexoraa AI",
    "kind": "Marketing & communications",
    "topics": [
      "AI",
      "Marketing"
    ],
    "audiences": [
      "Enterprise"
    ],
    "type": "Marketing & communications",
    "role": "I authored Haluvance’s first technical white paper for buyers evaluating enterprise AI governance.",
    "tags": [
      "AI Governance",
      "Technical Writing",
      "Enterprise AI",
      "Product Education",
      "Technical Buyers"
    ],
    "icon": "sound",
    "color": "lav",
    "result": "A technical white paper for enterprise buyers.",
    "question": "What do technical buyers need to understand about Haluvance before evaluating it?"
  },
  {
    "id": "trust",
    "title": "Trust Center and privacy coordination",
    "organization": "Nexoraa AI",
    "kind": "Operations",
    "topics": [],
    "audiences": [
      "Enterprise"
    ],
    "type": "Operations",
    "role": "I coordinated privacy and cookie-consent documentation alongside SOC 2 and ISO 27001 readiness work.",
    "tags": [
      "Enterprise Trust",
      "SOC 2 Readiness",
      "ISO 27001 Readiness",
      "Privacy",
      "Cookie Consent",
      "Policy Documentation"
    ],
    "icon": "book",
    "color": "lav",
    "result": "Privacy documentation and cookie-consent coordination.",
    "question": "Where can buyers find the company’s privacy and compliance information?"
  },
  {
    "id": "takedown",
    "title": "Website-copy investigation",
    "organization": "Nexoraa AI",
    "kind": "Operations",
    "topics": [],
    "audiences": [
      "Enterprise"
    ],
    "type": "Operations",
    "role": "I coordinated the investigation and takedown work involving copied website content.",
    "tags": [
      "Brand Protection",
      "Website Monitoring",
      "Incident Coordination",
      "Digital Operations",
      "Cross-functional Execution"
    ],
    "icon": "book",
    "color": "lav",
    "result": "A coordinated response to a website-copy incident.",
    "question": "How should the team respond when another site copies its content?"
  },
  {
    "id": "cardiac",
    "title": "RPMS.Cardiac",
    "kind": "Patient monitoring",
    "icon": "pulse",
    "color": "pink",
    "topics": [
      "Healthcare",
      "IoT",
      "AI"
    ],
    "role": "I designed a dashboard to help clinicians follow cardiac patients for 90 days after discharge.",
    "result": "A prototype links smartwatch readings, risk scores and alerts using simulated records.",
    "link": [
      "Open the project deck",
      "media/rpms-cardiac.pdf"
    ],
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Care teams",
      "Consumer"
    ],
    "type": "Product design",
    "tags": [
      "Heart Health",
      "Remote Patient Monitoring",
      "Wearables",
      "Predictive Risk Scoring",
      "Post-discharge Patients",
      "Cardiologists",
      "Caregivers"
    ],
    "status": "Prototype",
    "brief": [
      "In the first 90 days at home after a hospital stay, cardiac patients, families and doctors need a way to follow recovery.",
      "Between appointments, a gradual change in vital signs can be hard to spot.",
      "We designed a service where patients rent a smartwatch from the hospital. The watch sends vital signs to the hospital continuously. A model uses those patterns to predict deterioration, update a risk score and alert doctors on the dashboard I designed.",
      "Patients can log symptoms, families can check in and doctors can prioritize follow-up. The goal is reassurance and fewer avoidable readmissions. We demonstrated the design with simulated records."
    ],
    "film": 1
  },
  {
    "id": "elder",
    "title": "FlexiThera · Elderly Health",
    "kind": "Design thinking",
    "icon": "heart",
    "color": "pink",
    "topics": [
      "Healthcare",
      "User research"
    ],
    "role": "I interviewed older adults across three locations and mapped where everyday activities became difficult.",
    "result": "Our research informed FlexiThera, an assisted movement concept for home use.",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Consumer"
    ],
    "type": "User research",
    "tags": [
      "Healthcare",
      "Older Adults",
      "Aging in Place",
      "Care Access",
      "Qualitative Research",
      "Journey Mapping",
      "Inclusive Design"
    ],
    "status": "Concept",
    "brief": [
      "Older adults living alone described pain during everyday movement.",
      "How could they fit gentle activity into their routine without someone there to help?",
      "I used interviews across three locations to create personas and journey maps. Our team proposed FlexiThera, a device for assisted movement at home.",
      "The concept surfaced a key question for testing. Can someone position the device independently?"
    ],
    "film": 6
  },
  {
    "id": "momecho",
    "title": "MoMEcho",
    "kind": "AI smart cradle",
    "icon": "sound",
    "color": "lav",
    "topics": [
      "AI",
      "IoT",
      "User research"
    ],
    "role": "I worked on cry detection and the parent app for a smart cradle.",
    "result": "Our team reported 96% accuracy in detecting a cry. The app also suggests possible reasons.",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Consumer"
    ],
    "type": "Product design",
    "tags": [
      "AI",
      "Baby Tech",
      "Cry Classification",
      "Embedded Systems",
      "Soothing Automation",
      "Infants",
      "Parents and Caregivers"
    ],
    "status": "Smart cradle concept",
    "brief": [
      "New parents wake up several times a night to a crying baby.",
      "Half asleep, they’re left guessing whether their baby is hungry, uncomfortable or just tired.",
      "I worked on a smart cradle and companion app. Our algorithm detects a cry, then uses patterns in pitch and frequency to suggest a possible reason in the app.",
      "Our team reported 96% accuracy for cry detection. The reason is a separate estimate that gives parents a starting point for checking what their baby needs."
    ],
    "film": 4,
    "link": [
      "Pitch deck · PDF",
      "media/momecho.pdf"
    ]
  },
  {
    "id": "credmitra",
    "title": "CredMitra",
    "kind": "Financial inclusion",
    "icon": "book",
    "color": "mint",
    "topics": [
      "User research"
    ],
    "role": "I turned research with low-income borrowers into requirements for a credit-access MVP.",
    "result": "A prototype spanning loan matching, multilingual support, and financial literacy.",
    "link": [
      "View the prototype document",
      "media/credmitra.pdf"
    ],
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Consumer"
    ],
    "type": "Product design",
    "tags": [
      "Fintech",
      "Financial Inclusion",
      "Low-income Borrowers",
      "Community Lending",
      "Credit Access",
      "Multilingual UX",
      "Financial Literacy"
    ],
    "featured": true,
    "brief": [
      "People on low incomes were looking for credit from local lenders.",
      "Borrowers described unfamiliar terms, language barriers and concerns about scams.",
      "I translated interviews into a multilingual prototype. Borrowers can compare lenders, look for verification details and read explanations while exploring offers.",
      "The prototype connects loan matching, financial education and repayment tracking in one place."
    ],
    "film": 2
  },
  {
    "id": "bigbasket",
    "title": "BigBasket vending-machine redesign",
    "organization": "IIIT Hyderabad",
    "kind": "Product design",
    "topics": [
      "User research"
    ],
    "audiences": [
      "Consumer"
    ],
    "type": "Product design",
    "role": "I researched how students bought snacks from the BigBasket machine on our campus.",
    "tags": [
      "Retail Tech",
      "Self-service Kiosks",
      "Shoppers",
      "Mobile UX",
      "Kano Model",
      "Quality Function Deployment",
      "Affinity Mapping"
    ],
    "icon": "screen",
    "color": "mint",
    "result": "We proposed snack requests for students and refill alerts for staff.",
    "status": "UX redesign",
    "brief": [
      "Students relied on our campus BigBasket machine for snacks between classes and during exams.",
      "Students told us they couldn’t request snacks. Staff had to guess what to stock, and popular items could sell out quickly around deadlines.",
      "I grouped the interview findings and helped prioritize two features. Students could request snacks from BigBasket’s catalog. Staff would get refill alerts based on stock levels and how quickly each snack was selling.",
      "The proposed redesign gives staff a list of what to bring and when. Students get a say in the selection and a better chance of finding their favorites."
    ],
    "film": 7,
    "link": [
      "Design deck · PDF",
      "media/bigbasket.pdf"
    ]
  },
  {
    "id": "environ",
    "title": "Environ · Delhi emissions forecasting",
    "kind": "Environmental analytics",
    "icon": "chart",
    "color": "mint",
    "topics": [
      "AI"
    ],
    "role": "I helped model Delhi’s greenhouse gas emissions by sector using data from 2005 to 2018.",
    "result": "Our team documented the model and its forecasts in a research paper.",
    "link": [
      "Team paper · PDF",
      "media/delhi.pdf"
    ],
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Research & education"
    ],
    "type": "Analytics",
    "tags": [
      "Climate Tech",
      "Machine Learning",
      "Carbon Emissions",
      "Sector-level Forecasting",
      "Environmental Analytics",
      "Delhi NCR"
    ],
    "brief": [
      "Our team studied greenhouse gas emissions in Delhi from 2005 to 2018.",
      "Which differences between sectors help explain changes in emissions?",
      "I worked on sector-level estimates using an XGBoost model. We compared inputs such as gas type and economic subsector.",
      "The initial model scored 0.88 on R², a measure of fit. Gas type and subsector were among the most useful factors."
    ],
    "film": 8
  },
  {
    "id": "godavari",
    "title": "Godavari groundwater prediction",
    "organization": "IIIT Hyderabad",
    "kind": "Analytics",
    "topics": [
      "AI"
    ],
    "audiences": [
      "Research & education"
    ],
    "type": "Analytics",
    "role": "I helped match well readings with rainfall records across the Godavari Basin.",
    "tags": [
      "Water Resources",
      "Hydrology",
      "Machine Learning",
      "Groundwater Forecasting",
      "Rainfall Data",
      "Environmental Data Engineering",
      "Godavari Basin"
    ],
    "icon": "chart",
    "color": "mint",
    "result": "We compared groundwater forecasts on roughly 48,000 observations.",
    "brief": [
      "We studied changing groundwater levels in the Godavari Basin.",
      "How much could well location, rainfall and the time of year tell us about future levels?",
      "I helped combine rainfall and well readings across roughly 48,000 observations. We compared several forecasting models.",
      "XGBoost had the closest fit on the study data, with an R² of 0.85 versus 0.51 for the best LSTM model. Season was the strongest predictor."
    ],
    "film": 9,
    "link": [
      "Research paper · PDF",
      "media/godavari.pdf"
    ]
  },
  {
    "id": "goodmonk",
    "title": "GoodMonk startup-funding pitch",
    "organization": "IIIT Hyderabad",
    "kind": "Product strategy",
    "topics": [],
    "audiences": [],
    "type": "Product strategy",
    "status": "Course submission",
    "role": "I co-developed a course pitch for taking a nutrition brand from online sales into stores.",
    "tags": [
      "Entrepreneurship",
      "Startup Funding",
      "Pitch Deck",
      "Investor Communication",
      "Team Project"
    ],
    "icon": "bulb",
    "color": "mint",
    "result": "Our team compared sales channels and modeled a hypothetical funding round.",
    "brief": [
      "Our course team explored how Good Monk could reach families shopping in stores.",
      "What would an investor need to understand about expanding beyond online sales?",
      "I co-developed a pitch comparing distribution channels and explaining how a hypothetical funding round could support retail expansion.",
      "Our class submission paired the retail strategy with illustrative financial projections."
    ],
    "film": 10
  },
  {
    "id": "teaching",
    "title": "Teaching usability",
    "kind": "IIIT Hyderabad · Jan–May 2026",
    "icon": "book",
    "color": "butter",
    "topics": [],
    "role": "I guided 7–10 teams, about 30 students, from problem framing to interview strategy.",
    "result": "Heuristic reviews and inclusive-design critiques of student prototypes.",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Research & education"
    ],
    "type": "Teaching & training",
    "tags": [
      "UX Mentorship",
      "Usability Evaluation",
      "Accessibility",
      "Inclusive Design",
      "Older Adults",
      "Pregnant Users",
      "Low-income Users"
    ],
    "question": "How can student teams check whether their designs work for people with different needs?"
  },
  {
    "id": "flexible",
    "title": "IIIT Hyderabad Flexible Learning",
    "organization": "IIIT Hyderabad",
    "kind": "Marketing & communications",
    "topics": [
      "Marketing"
    ],
    "audiences": [
      "Research & education"
    ],
    "type": "Marketing & communications",
    "role": "I contributed market research to an education marketing engagement focused on flexible learning and learners.",
    "tags": [
      "Education",
      "Flexible Learning",
      "Market Research",
      "Education Marketing",
      "Learners"
    ],
    "icon": "sound",
    "color": "mint",
    "result": "Learner research for IIIT Hyderabad Flexible Learning.",
    "question": "What matters to learners considering a flexible study program?"
  },
  {
    "id": "trials",
    "title": "Clinical-trial and disease-cohort curation",
    "organization": "Elucidata",
    "kind": "Data curation",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Enterprise",
      "Research & education"
    ],
    "type": "Data curation",
    "role": "I curated clinical-trial and patient-cohort data across oncology, cardiology, neurology, and immunology.",
    "tags": [
      "Clinical Research",
      "Clinical Trials",
      "Patient Cohorts",
      "Oncology",
      "Cardiology",
      "Neurology",
      "Immunology"
    ],
    "icon": "dna",
    "color": "pink",
    "result": "Curated records across four therapeutic areas.",
    "question": "How can researchers find comparable patient groups across studies?"
  },
  {
    "id": "omics",
    "title": "Multi-omics and sequencing data",
    "organization": "Elucidata",
    "kind": "Data curation",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Enterprise",
      "Research & education"
    ],
    "type": "Data curation",
    "role": "I standardized metadata for sequencing, transcriptomics, and proteomics datasets used by computational biologists.",
    "tags": [
      "Multi-omics",
      "Genomics",
      "Next-generation Sequencing",
      "Transcriptomics",
      "Proteomics",
      "Metadata Standardization",
      "Computational Biologists"
    ],
    "icon": "dna",
    "color": "pink",
    "result": "Consistent metadata across multiple kinds of sequencing data.",
    "question": "How can computational biologists interpret records from different sequencing studies?"
  },
  {
    "id": "species",
    "title": "Preclinical and cross-species curation",
    "organization": "Elucidata",
    "kind": "Data curation",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Enterprise",
      "Research & education"
    ],
    "type": "Data curation",
    "role": "I curated data from organoids, cell lines, and in-vitro and in-vivo studies for translational research.",
    "tags": [
      "Preclinical Research",
      "Organoids",
      "Cell Lines",
      "In Vitro Studies",
      "In Vivo Studies",
      "Cross-species Data",
      "Translational Research"
    ],
    "icon": "dna",
    "color": "pink",
    "result": "Curated preclinical records spanning different study models.",
    "question": "How can researchers compare records from different preclinical models?"
  },
  {
    "id": "audits",
    "title": "Biomedical data audits",
    "organization": "Elucidata",
    "kind": "Data curation",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Enterprise",
      "Research & education"
    ],
    "type": "Data curation",
    "role": "I reviewed annotations and ontology alignment in vendor-curated datasets and helped improve quality checks.",
    "tags": [
      "Data Quality",
      "Quality Assurance",
      "Annotation Review",
      "Ontology Alignment",
      "Vendor Data",
      "Curation Workflows",
      "Research Operations"
    ],
    "icon": "dna",
    "color": "pink",
    "result": "Annotation reviews and quality checks for vendor data.",
    "question": "Can scientists trust labels applied by different data vendors?"
  },
  {
    "id": "merck",
    "title": "Merck clinical data models",
    "organization": "Elucidata",
    "kind": "Product strategy",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Enterprise",
      "Research & education"
    ],
    "type": "Product strategy",
    "role": "I evaluated the market viability of clinical data models and translated therapeutic use cases into product recommendations.",
    "tags": [
      "Pharma R&D",
      "Model-based Meta-analysis",
      "Clinical Data Models",
      "Market Viability",
      "Therapeutic Use Cases",
      "Product Strategy"
    ],
    "icon": "bulb",
    "color": "pink",
    "result": "Product recommendations grounded in therapeutic use cases.",
    "question": "Where might clinical data models meet a real need for pharmaceutical research teams?"
  },
  {
    "id": "owkin",
    "title": "Owkin multimodal cohort harmonization",
    "organization": "Elucidata",
    "kind": "Data curation",
    "topics": [
      "AI",
      "Healthcare"
    ],
    "audiences": [
      "Enterprise",
      "Research & education"
    ],
    "type": "Data curation",
    "role": "I harmonized radiology and pathology cohort data to support clinical analytics and machine-learning pipelines.",
    "tags": [
      "Healthcare AI",
      "Medical Imaging",
      "Radiology",
      "Pathology",
      "Cohort Harmonization",
      "Taxonomy Design",
      "ML Pipelines"
    ],
    "icon": "dna",
    "color": "pink",
    "result": "Harmonized cohorts for multimodal analysis.",
    "question": "How can imaging teams compare patient groups across radiology and pathology?"
  },
  {
    "id": "thesis",
    "title": "Bioinformatics thesis",
    "kind": "Amity University Rajasthan",
    "icon": "dna",
    "color": "lav",
    "topics": [
      "Healthcare"
    ],
    "role": "I investigated Cordyceps militaris compounds using data mining and in-silico screening.",
    "result": "A B.Tech thesis using AutoDock Vina and PyRx for molecular docking.",
    "organization": "Amity University Rajasthan",
    "audiences": [
      "Research & education"
    ],
    "type": "Academic research",
    "tags": [
      "Bioinformatics",
      "Natural Products",
      "Ethnopharmacology",
      "Literature Mining",
      "In-silico Screening",
      "Molecular Docking",
      "AutoDock Vina"
    ],
    "question": "Which Cordyceps militaris compounds had been studied across multiple disease targets?"
  },
  {
    "id": "review",
    "title": "The Cordyceps review",
    "kind": "Independent publication · 2022",
    "icon": "leaf",
    "color": "butter",
    "topics": [
      "Healthcare"
    ],
    "role": "I was corresponding author on a review of bioactive metabolites in Cordyceps militaris.",
    "result": "A 2022 review in the International Journal of Pharmaceutical Technology and Biotechnology.",
    "link": [
      "Read the published paper",
      "https://www.ijptb.com/manuscript/IJPTB0903001.pdf"
    ],
    "note": "This independent publication grew out of my bioinformatics background. It reviews the literature on the therapeutic potential of Cordyceps metabolites in the context of COVID-19.",
    "organization": "Amity University Rajasthan",
    "audiences": [
      "Research & education"
    ],
    "type": "Academic research",
    "status": "Published review",
    "tags": [
      "Scientific Publication",
      "COVID-19",
      "Fungal Metabolites",
      "Natural Products",
      "Therapeutic Research",
      "Literature Review",
      "Corresponding Author"
    ],
    "question": "What had researchers published about Cordyceps militaris metabolites in the context of COVID-19?"
  },
  {
    "id": "nextgen",
    "title": "NextGenHelper genomics training",
    "organization": "Amity University Rajasthan",
    "kind": "Teaching & training",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Research & education"
    ],
    "type": "Teaching & training",
    "status": "Training",
    "role": "I took technical training in genomics, next-generation sequencing, and biological data analysis.",
    "tags": [
      "Bioinformatics",
      "Genomics",
      "Next-generation Sequencing",
      "Biological Data Analysis",
      "Technical Training"
    ],
    "icon": "book",
    "color": "butter",
    "result": "Technical training in genomic data analysis."
  },
  {
    "id": "ensembl",
    "title": "Ensembl genome annotation and REST APIs",
    "organization": "Amity University Rajasthan",
    "kind": "Teaching & training",
    "topics": [],
    "audiences": [
      "Research & education"
    ],
    "type": "Teaching & training",
    "status": "Training",
    "role": "My Ensembl training covered genome annotation, genomic databases, and REST APIs.",
    "tags": [
      "Genome Annotation",
      "Ensembl",
      "REST APIs",
      "Genomic Databases",
      "Bioinformatics",
      "EMBL-EBI"
    ],
    "icon": "book",
    "color": "butter",
    "result": "Training in accessing and interpreting genome annotations."
  },
  {
    "id": "epigenetics",
    "title": "Cancer epigenetics training",
    "organization": "Amity University Rajasthan",
    "kind": "Teaching & training",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Research & education"
    ],
    "type": "Teaching & training",
    "status": "Training",
    "role": "I studied the relationship between epigenetics, molecular biology, and cancer research.",
    "tags": [
      "Oncology",
      "Epigenetics",
      "Molecular Biology",
      "Cancer Research",
      "Technical Training"
    ],
    "icon": "book",
    "color": "butter",
    "result": "Technical training in cancer epigenetics."
  },
  {
    "id": "schrodinger",
    "title": "Schrödinger drug-design workshop",
    "organization": "Amity University Rajasthan",
    "kind": "Teaching & training",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Research & education"
    ],
    "type": "Teaching & training",
    "status": "Workshop",
    "role": "I attended a workshop on computational modeling and computer-aided drug design with Schrödinger.",
    "tags": [
      "Computational Biology",
      "Computer-aided Drug Design",
      "Molecular Modeling",
      "Schrödinger",
      "Drug Discovery"
    ],
    "icon": "book",
    "color": "butter",
    "result": "Workshop in computational molecular modeling."
  },
  {
    "id": "yvette",
    "title": "Yvette Dynasty",
    "kind": "Entrepreneurship · 2021–22",
    "icon": "leaf",
    "color": "mint",
    "topics": [
      "Healthcare",
      "User research"
    ],
    "role": "I led user research, early market validation, and R&D collaboration for a nutraceutical venture.",
    "result": "Fermented-coffee and Cordyceps prototypes and microgreens-based nutrition concepts.",
    "organization": "Independent & ventures",
    "audiences": [
      "Consumer"
    ],
    "type": "Entrepreneurship",
    "tags": [
      "Entrepreneurship",
      "Nutraceuticals",
      "Ethnopharmacology",
      "Consumer Wellness",
      "Product Discovery",
      "R&D",
      "Early Market Validation"
    ],
    "brief": [
      "Our early-stage venture explored nutrition products for everyday routines.",
      "Which ideas were worth developing into samples?",
      "I led user research and early market validation, then worked with R&D on concepts we could prototype.",
      "We developed fermented coffee and Cordyceps prototypes and explored nutrition products made with microgreens."
    ]
  },
  {
    "id": "coffee",
    "title": "Fermented coffee and Cordyceps prototypes",
    "organization": "Independent & ventures",
    "kind": "Entrepreneurship",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Consumer"
    ],
    "type": "Entrepreneurship",
    "status": "Prototypes",
    "role": "As part of Yvette Dynasty’s R&D, I developed fermented-coffee and functional-mushroom prototypes for health-conscious consumers.",
    "tags": [
      "Food Tech",
      "Fermented Coffee",
      "Functional Mushrooms",
      "Product Prototyping",
      "Functional Beverages",
      "Health-conscious Consumers"
    ],
    "icon": "leaf",
    "color": "mint",
    "result": "Fermented-coffee and functional-mushroom prototypes.",
    "question": "How might functional ingredients fit into an everyday coffee routine?"
  },
  {
    "id": "vitadyn",
    "title": "Vita Dyn",
    "organization": "Independent & ventures",
    "kind": "Entrepreneurship",
    "topics": [
      "Healthcare"
    ],
    "audiences": [
      "Consumer"
    ],
    "type": "Entrepreneurship",
    "status": "Concepts",
    "role": "I explored microgreens and herbal functional-food concepts, including nutrition bars for direct-to-consumer use.",
    "tags": [
      "Functional Foods",
      "Microgreens",
      "Herbal Nutrition",
      "Nutrition Bars",
      "Direct-to-consumer",
      "Product Concept Development",
      "Health-conscious Consumers"
    ],
    "icon": "leaf",
    "color": "mint",
    "result": "Early concepts for microgreens and herbal nutrition bars.",
    "question": "How could consumers incorporate microgreens and herbs into a familiar snack?"
  },
  {
    "id": "appopener",
    "title": "AppOpener Influencer",
    "organization": "Independent & ventures",
    "kind": "Product strategy",
    "topics": [],
    "audiences": [
      "Consumer"
    ],
    "type": "Product strategy",
    "status": "Strategy engagement",
    "role": "I worked on product strategy for a digital platform serving influencers and content creators.",
    "tags": [
      "Creator Economy",
      "Influencer Tech",
      "Product Strategy",
      "Digital Platforms",
      "Content Creators"
    ],
    "icon": "bulb",
    "color": "mint",
    "result": "Product strategy work for a creator platform."
  },
  {
    "id": "fitme",
    "title": "Fitme–Nirogalaya",
    "organization": "Independent & ventures",
    "kind": "Marketing & communications",
    "topics": [
      "Marketing"
    ],
    "audiences": [],
    "type": "Marketing & communications",
    "status": "Strategy engagement",
    "role": "I contributed product marketing strategy in a startup consulting engagement.",
    "tags": [
      "Product Marketing",
      "Product Strategy",
      "Startup Consulting"
    ],
    "icon": "sound",
    "color": "mint",
    "result": "A startup product marketing strategy engagement."
  },
  {
    "id": "niviraa",
    "title": "Niviraa.com",
    "organization": "Independent & ventures",
    "kind": "Product strategy",
    "topics": [],
    "audiences": [],
    "type": "Product strategy",
    "status": "Strategy engagement",
    "role": "I worked on product strategy and innovation in a startup consulting engagement.",
    "tags": [
      "Product Strategy",
      "Product Innovation",
      "Startup Consulting"
    ],
    "icon": "bulb",
    "color": "mint",
    "result": "A consulting engagement in product innovation."
  },
  {
    "id": "risk",
    "title": "Institutional risk audit",
    "role": "I mapped 25 risks across five categories for a fictional university.",
    "result": "A scoring model that accounts for how easily a loss can be reversed.",
    "kind": "Risk analysis",
    "type": "Research",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Enterprise"
    ],
    "tags": [
      "Risk mapping",
      "Prioritization",
      "Business continuity"
    ],
    "topics": [],
    "color": "lav",
    "icon": "screen",
    "status": "Coursework",
    "brief": [
      "A fictional university needed to prioritize operational risks.",
      "An outage and a permanent loss could receive the same risk score.",
      "I mapped 25 risks in five categories and added reversibility to likelihood and impact.",
      "Reviewers could distinguish a temporary disruption from damage they couldn’t undo."
    ],
    "film": 11
  },
  {
    "id": "events",
    "title": "Customer event maps",
    "role": "I helped map when two groups of readers might look for business advice.",
    "result": "Two reader journeys with messages and channels for each.",
    "kind": "Customer journeys",
    "type": "Product marketing",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Consumer"
    ],
    "tags": [
      "Journey mapping",
      "Segmentation",
      "Messaging"
    ],
    "topics": [
      "Marketing"
    ],
    "color": "lav",
    "icon": "screen",
    "status": "Coursework",
    "brief": [
      "A career changer and an exhausted founder both look for business advice.",
      "What makes each reader pick up a particular book?",
      "I helped trace the moments that trigger interest for each group.",
      "Our team proposed different channels and messages for the two reader journeys."
    ],
    "film": 12,
    "link": [
      "Team presentation · PDF",
      "media/mapping.pdf"
    ]
  },
  {
    "id": "uml",
    "title": "Software design review",
    "role": "I traced how students submit assignments in a course portal.",
    "result": "A redesign that separates sign-in, coursework and submissions.",
    "kind": "Software design",
    "type": "Design review",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Education"
    ],
    "tags": [
      "UML",
      "PlantUML",
      "Refactoring"
    ],
    "topics": [],
    "color": "lav",
    "icon": "screen",
    "status": "Coursework",
    "brief": [
      "Students submit assignments through a course portal.",
      "Sign-in, courses and submissions shared overlapping responsibilities.",
      "I traced each step in class and sequence diagrams and proposed splitting it into smaller services.",
      "The diagrams show which service handles each task."
    ],
    "film": 13
  },
  {
    "id": "showcase",
    "title": "R&D Showcase",
    "role": "I compared 3D printing, conventional construction and repair after a fire.",
    "result": "An assessment of where each method is ready for use.",
    "kind": "Construction",
    "type": "Research",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Enterprise"
    ],
    "tags": [
      "3D printing",
      "Construction",
      "Technology assessment"
    ],
    "topics": [],
    "color": "lav",
    "icon": "screen",
    "status": "Coursework",
    "brief": [
      "Builders can choose between several methods for construction and repair.",
      "How ready is each approach for real projects?",
      "I compared the evidence for printed buildings, conventional construction and repair after a fire.",
      "The review identified open questions about materials and durability."
    ],
    "film": 14
  },
  {
    "id": "ather",
    "title": "Ather Trace",
    "role": "I designed a way to trace the materials in an electric vehicle from supplier to recycling.",
    "result": "A digital material passport concept with evidence for each batch.",
    "kind": "Traceability",
    "type": "Product design",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Enterprise"
    ],
    "tags": [
      "EV supply chains",
      "Traceability",
      "Wireframing"
    ],
    "topics": [],
    "color": "lav",
    "icon": "screen",
    "status": "Concept",
    "brief": [
      "Reviewers need to trace where electric vehicle materials came from.",
      "Where can they check the evidence for a supplier’s claim?",
      "I proposed a digital passport for each batch, linking supplier records, independent evidence and a change history.",
      "The dashboard concept shows how to trace a batch through recycling using illustrative data."
    ],
    "film": 15
  },
  {
    "id": "gdc",
    "title": "GDC Cohort Builder",
    "role": "I designed a search interface for cancer researchers using the Genomic Data Commons.",
    "result": "An offline prototype showing how plain-language searches translate into filters.",
    "kind": "Biomedical search",
    "type": "Prototype",
    "organization": "IIIT Hyderabad",
    "audiences": [
      "Researchers"
    ],
    "tags": [
      "LLM",
      "GDC API",
      "Bioinformatics"
    ],
    "topics": [
      "AI",
      "Healthcare"
    ],
    "color": "lav",
    "icon": "screen",
    "status": "Prototype",
    "brief": [
      "Cancer researchers use the Genomic Data Commons to find groups of records.",
      "How can they check that a search tool understood their question?",
      "I designed a plain-language search that displays filters, asks for clarification and explains which records it includes or excludes.",
      "The offline prototype shows how to review and save a search without displaying patient records."
    ],
    "film": 16,
    "link": [
      "Technical report · PDF",
      "media/gdc.pdf"
    ]
  }
];

const milestones = [
  {
    "id": "roots",
    "date": "2018–2022",
    "title": "Bioinformatics",
    "caption": "My start in life sciences",
    "icon": "dna",
    "color": "pink",
    "note": "At Amity University Rajasthan, I studied how computation could help answer biological questions. Along the way, I explored nutraceuticals and became a corresponding author.",
    "stories": [
      "thesis",
      "review",
      "yvette"
    ]
  },
  {
    "id": "data",
    "date": "2023–2025",
    "title": "Elucidata",
    "caption": "Making research data usable",
    "icon": "flask",
    "color": "mint",
    "note": "As a biocurator, I brought structure and quality checks to clinical and preclinical data. I received the Star Team Performer award in 2023.",
    "stories": [
      "polly"
    ]
  },
  {
    "id": "design",
    "date": "2024–2026",
    "title": "IIIT Hyderabad",
    "caption": "Learning product by doing",
    "icon": "book",
    "color": "butter",
    "note": "After qualifying GATE Biotechnology in 2024, I pursued an M.Tech in Product Design and Management. User research, design thinking, and entrepreneurship became central to my work.",
    "stories": [
      "aquasense",
      "fitsense",
      "environ",
      "teaching"
    ]
  },
  {
    "id": "making",
    "date": "Along the way",
    "title": "Project studio",
    "caption": "From fieldwork to prototypes",
    "icon": "bulb",
    "color": "pink",
    "note": "These projects let me follow different questions, from how borrowers find credit to how clinicians follow patients after discharge.",
    "stories": [
      "cardiac",
      "credmitra",
      "elder",
      "momecho"
    ]
  },
  {
    "id": "product",
    "date": "Jun 2026–present",
    "title": "Nexoraa AI",
    "caption": "Building enterprise AI tools",
    "icon": "screen",
    "color": "lav",
    "note": "As a product manager, I work with Engineering to turn discovery into usable interfaces, governance tools, and demos.",
    "stories": [
      "studio",
      "discovery",
      "haluvance",
      "workflows",
      "ask",
      "growth"
    ]
  }
];
