// Each entry supplies a card, a story and optional media.
// A demo uses video: {src, poster, captions, label}. A screenshot uses image: {src, alt}.
const profile = {
  photo: "media/yashi-sticker.png",
  cover: "media/cover.webp",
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
  "role": "I worked with engineering to build an enterprise AI workflow builder from the ground up.",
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
   "Workflow Builders",
   "0-to-1 product development",
   "Conversational UX",
   "Role-based access",
   "Prototyping",
   "User interviews"
  ],
  "result": "I designed two ways to review the same output and iterated with 12+ internal testers.",
  "sections": [
   [
    "The problem",
    "A technical reviewer could inspect raw JSON, while a business user needed an understandable result that was safe to share."
   ],
   [
    "My decision",
    "After 15+ interviews, I designed Simple and Technical views of the same output, with role-based viewing, export controls and watermarking."
   ],
   [
    "How I tested it",
    "I iterated on the pre-launch experience with 12+ internal testers. I also designed a conversational assistant for product questions and follow-up prompts."
   ]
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
  "sections": [
   [
    "The problem",
    "Outdoor workers and others exposed to prolonged heat can miss early signs of dehydration."
   ],
   [
    "My role",
    "I worked with Ashwani Raj and Akarsh Saxena at IIIT Hyderabad on a wearable hydration-monitoring system. We documented the system and prototype together."
   ],
   [
    "The design decision",
    "We paired a galvanic skin response sensor with an intervention. The system uses changes in skin conductance to trigger an alert and can deploy shade automatically."
   ],
   [
    "What came out of it",
    "Our team built a prototype and described its sensing, alerts, and shade mechanism in our project paper."
   ]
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
  ]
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
  "role": "I owned data quality and curation across 10,000+ clinical trials, research studies and sequencing datasets.",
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
  "result": "The curation pipelines reduced turnaround time by 10–20% and retrieval time by about 40%.",
  "note": "I worked with data scientists and engineers on clinical data products and developed quality checks for downstream use in machine learning."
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
  "role": "I studied how 25 gym-goers performed exercises and designed a camera-based exercise assistant.",
  "result": "Step-by-step posture guidance tested with 9–11 users.",
  "note": "Seeing a correct pose didn’t tell participants how to adjust their own bodies. I used that finding to design a sequence of corrections alongside body-keypoint detection.",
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
  "color": "lav"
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
  "role": "I conducted 25+ interviews with clients and stakeholders about adopting enterprise AI.",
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
  "result": "I turned those interviews into three personas, empathy maps and user journeys.",
  "note": "I mapped concerns about trust, governance and operational readiness alongside the obstacles buyers faced."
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
  "role": "I designed a clinician dashboard for the first 90 days after cardiac discharge.",
  "result": "Wearable vitals, risk scores, and alerts in one monitoring concept.",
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
  ]
 },
 {
  "id": "elder",
  "title": "Elderly Health",
  "kind": "Design thinking",
  "icon": "heart",
  "color": "pink",
  "topics": [
   "Healthcare",
   "User research"
  ],
  "role": "I studied older adults’ experiences in Hyderabad, Neemuch and Himachal Pradesh and mapped gaps in care.",
  "result": "Personas, journey maps, and a prototype for older adults living alone.",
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
  ]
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
  "role": "I worked on cry detection, designed the alert flow for parents and helped plan how to reach families directly.",
  "result": "A smart-cradle concept shaped by user research.",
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
  ]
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
  "role": "I studied the transition from app to kiosk using affinity mapping, the Kano model, and Quality Function Deployment.",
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
  "color": "mint"
 },
 {
  "id": "environ",
  "title": "Team Environ",
  "kind": "Environmental analytics",
  "icon": "chart",
  "color": "mint",
  "topics": [
   "AI"
  ],
  "role": "I worked with Team Environ to model Delhi’s sector-wise greenhouse gas emissions.",
  "result": "A team paper on emissions estimates and forecasts using 2005–2018 data.",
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
  ]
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
  "role": "I worked on estimating groundwater levels in the Godavari Basin from well and rainfall records.",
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
  "color": "mint"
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
  "role": "I co-developed a funding pitch deck for a course project, focusing on how to communicate a startup idea to investors.",
  "tags": [
   "Entrepreneurship",
   "Startup Funding",
   "Pitch Deck",
   "Investor Communication",
   "Team Project"
  ],
  "icon": "bulb",
  "color": "mint"
 },
 {
  "id": "teaching",
  "title": "Teaching assistant · UX and usability",
  "kind": "IIIT Hyderabad · Jan–May 2026",
  "icon": "book",
  "color": "butter",
  "topics": [],
  "role": "I guided about 30 students across 7–10 teams through research planning, interviews and heuristic evaluation.",
  "result": "I reviewed their prototypes for usability and accessibility.",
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
  ]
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
  "role": "I researched prospective learners for IIIT Hyderabad’s flexible learning programmes.",
  "tags": [
   "Education",
   "Flexible Learning",
   "Market Research",
   "Education Marketing",
   "Learners"
  ],
  "icon": "sound",
  "color": "mint"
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
  "color": "pink"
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
  "color": "pink"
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
  "color": "pink"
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
  "color": "pink"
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
  "role": "I studied compounds in Cordyceps militaris using data mining and in silico screening.",
  "result": "A BTech thesis using AutoDock Vina and PyRx for molecular docking.",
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
  ]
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
  "role": "I was the corresponding author of a review of bioactive metabolites in Cordyceps militaris.",
  "result": "Thapa Y, Lakhawat SS, Kumar S, Kumar V. Bioactive Metabolites of Cordyceps militaris with Therapeutic Potential against Covid-19: Review. International Journal of Pharmaceutical Technology and Biotechnology. 2022, 9(3), pp. 1–13.",
  "link": [
   "Publisher’s PDF ↗",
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
  ]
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
  "role": "I trained in genomics, next-generation sequencing, and biological data analysis.",
  "tags": [
   "Bioinformatics",
   "Genomics",
   "Next-generation Sequencing",
   "Biological Data Analysis",
   "Technical Training"
  ],
  "icon": "book",
  "color": "butter"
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
  "color": "butter"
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
  "color": "butter"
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
  "color": "butter"
 },
 {
  "id": "yvette",
  "title": "Yvette Dynasty · Founder",
  "kind": "Entrepreneurship · 2021–22",
  "icon": "leaf",
  "color": "mint",
  "topics": [
   "Healthcare",
   "User research"
  ],
  "role": "I founded a nutraceutical venture and led customer research, early market validation and product development with R&D collaborators.",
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
  "color": "mint"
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
  "color": "mint"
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
  "color": "mint"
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
  "role": "I helped a startup plan how to market its product.",
  "tags": [
   "Product Marketing",
   "Product Strategy",
   "Startup Consulting"
  ],
  "icon": "sound",
  "color": "mint"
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
  "role": "I helped Niviraa explore new product ideas as part of a consulting project.",
  "tags": [
   "Product Strategy",
   "Product Innovation",
   "Startup Consulting"
  ],
  "icon": "bulb",
  "color": "mint"
 },
 {
  "id": "governance",
  "title": "AI platform governance",
  "kind": "Product strategy",
  "icon": "chip",
  "color": "lav",
  "topics": [
   "AI",
   "Product strategy"
  ],
  "role": "I compared 9+ enterprise AI and governance platforms and helped bring two engineering prototypes into one product direction.",
  "result": "The design connected permissions, policy rules and human approvals.",
  "organization": "Nexoraa AI",
  "audiences": [
   "Enterprise"
  ],
  "type": "Product strategy",
  "tags": [
   "AI governance",
   "AI platforms",
   "RBAC",
   "Human-in-the-loop review",
   "Competitive analysis",
   "Product strategy"
  ],
  "sections": [
   [
    "The challenge",
    "Enterprise buyers wanted clear answers about who could authorize an AI action and where a person would remain accountable."
   ],
   [
    "How I set direction",
    "I compared 9+ platforms, mapped gaps in positioning and worked with engineering to align two prototypes around a shared direction."
   ],
   [
    "What I designed",
    "I designed interfaces for action and contract catalogs, assigned roles and pilot monitoring. The controls made it possible to specify who could approve an action."
   ]
  ]
 },
 {
  "id": "agents",
  "title": "Multi-agent workflows",
  "kind": "Product design",
  "icon": "path",
  "color": "mint",
  "topics": [
   "AI"
  ],
  "role": "I turned business procedures into workflows with explicit agent roles, execution rules and human approvals.",
  "result": "I ran six to seven workflows across two client demos.",
  "organization": "Nexoraa AI",
  "audiences": [
   "Enterprise"
  ],
  "type": "Product design",
  "tags": [
   "Agentic AI",
   "Multi-agent workflows",
   "Workflow orchestration",
   "Policy enforcement",
   "HITL",
   "RBAC",
   "Cross-functional collaboration"
  ],
  "sections": [
   [
    "The task",
    "Translate a business procedure into a sequence of actions an AI system could follow."
   ],
   [
    "My decisions",
    "I defined each agent’s responsibilities, the order of execution and the points where an authorized person had to approve the next step."
   ],
   [
    "What I demonstrated",
    "I ran six to seven workflows across two client demos. This work covered prototypes and demonstrations."
   ]
  ]
 },
 {
  "id": "growth",
  "title": "AI search visibility",
  "kind": "Marketing & communications",
  "icon": "chart",
  "color": "butter",
  "topics": [
   "Marketing",
   "AI"
  ],
  "role": "I led answer engine optimization research across 140+ industry terms.",
  "result": "Term coverage rose from 36% to 82.75%. Brand Radar reported a 22% increase in AI visibility.",
  "organization": "Nexoraa AI",
  "audiences": [
   "Enterprise"
  ],
  "type": "Marketing & communications",
  "tags": [
   "AEO",
   "Answer engine optimization",
   "SEO",
   "Growth analytics",
   "Amplitude",
   "Product communication"
  ],
  "sections": [
   [
    "What I researched",
    "I examined how frequently the brand appeared in AI-generated answers across more than 140 industry terms."
   ],
   [
    "What changed",
    "Term coverage rose from 36% to 82.75%. Brand Radar measured a separate 22% increase in AI visibility."
   ],
   [
    "Measurement planning",
    "I also defined Amplitude tracking requirements for the website."
   ]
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
  "date": "Mar 2023–Mar 2025",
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
  "caption": "Learning product design",
  "icon": "book",
  "color": "butter",
  "note": "After passing the GATE Biotechnology exam in 2024, I pursued an MTech in Product Design and Management. User research, design thinking, and entrepreneurship became central to my work.",
  "stories": [
   "cardiac",
   "aquasense",
   "fitsense",
   "environ",
   "momecho"
  ]
 },
 {
  "id": "making",
  "date": "Jan–May 2026",
  "title": "UX mentorship",
  "caption": "Teaching usability",
  "icon": "bulb",
  "color": "pink",
  "note": "As a teaching assistant at IIIT Hyderabad, I helped student teams plan interviews and evaluate designs for older adults, pregnant users and people with limited incomes.",
  "stories": [
   "teaching",
   "elder",
   "credmitra"
  ]
 },
 {
  "id": "product",
  "date": "Jun–Nov 2026",
  "title": "Nexoraa AI",
  "caption": "Building enterprise AI tools",
  "icon": "screen",
  "color": "lav",
  "note": "As a product manager, I brought customer research and competitive analysis into decisions about enterprise AI workflows, access controls and product positioning.",
  "stories": [
   "governance",
   "agents",
   "studio",
   "discovery",
   "growth"
  ]
 }
];
