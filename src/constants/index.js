export const personalInfo = {
  name: "Savindu Dilshan Wickramasinghe",
  shortName: "Savindu Wickramasinghe",
  preferredName: "Savindu",
  title: "Electronic & Telecommunication Engineering Undergraduate",
  tagline: "Computer Vision, Vision-Language Models (VLMs), and Embodied AI Researcher",
  summary:
    "Undergraduate engineering researcher at the University of Moratuwa (expected June 2027) specialising in Computer Vision, Vision-Language Models, and Embodied AI. Research interests include visual grounding, open-vocabulary segmentation, 3D scene understanding, and vision-language reasoning for autonomous systems.",
  university: "University of Moratuwa, Sri Lanka",
  location: "Colombo, Sri Lanka",
  email: "savindudilshan124@gmail.com",
  phone: "+94 713 359 700",
  gpa: "3.84 / 4.00",
  deansList: "Dean's List (Semesters 1, 2, 3, and 6)",
  avatar: "./images/savindu.jpg",
  cvPath: "./Savindu_Wickramasinghe_CV.pdf",
  cvFileName: "Savindu_Dilshan_Wickramasinghe_CV.pdf",
  github: "https://github.com/Savidilsh",
  linkedin: "https://www.linkedin.com/in/savindu-dilshan-wickramasinghe/",
  portfolioUrl: "https://savidilsh.github.io/Portfolio-main/",
  interests: [
    "Computer Vision",
    "Vision-Language Models (VLMs)",
    "Embodied AI & VLN",
    "Open-Vocabulary Segmentation",
    "3D Scene Understanding",
    "Autonomous Robotics & SLAM",
  ],
  stats: [
    { label: "Cumulative GPA", value: "3.84", detail: "Dean's List: Sem 1, 2, 3 & 6" },
    { label: "Publications", value: "2", detail: "arXiv 2026 & TAAI 2026" },
    { label: "Competition Awards", value: "6+", detail: "CODEFEST, IEEE AI, CTF & More" },
    { label: "Research", value: "MBZUAI", detail: "Prof. Ian Reid · Computer Vision" },
  ],
};

export const publications = [
  {
    id: "vespaseg",
    title: "VespaSeg: A Resource-Aware Ground-then-Segment Pipeline for Referring Expression Segmentation",
    authors: "Savindu Dilshan Wickramasinghe",
    venue: "arXiv preprint, 2026",
    badge: "First Author · arXiv 2026",
    image: "./images/projects/vespaseg.svg",
    summary:
      "Modular referring-expression segmentation pipeline combining Florence-2 for language-guided bounding-box prediction and MobileSAM for pixel-level mask generation.",
    highlights: [
      "Evaluated on 3,811 image-expression records using a repository-specific RefCOCO validation protocol.",
      "Achieved 73.64% mIoU and 84.60% precision at IoU 0.5.",
      "Delivered 22.8 cached-image queries per second with only 2.20 GB mean allocated GPU memory on an NVIDIA RTX 6000 Ada.",
    ],
    technologies: ["Florence-2", "MobileSAM", "Referring Expression Segmentation", "PyTorch", "RefCOCO"],
    links: [
      { label: "arXiv Paper", url: "https://arxiv.org/abs/2608.01077", type: "paper" },
      { label: "GitHub Code", url: "https://github.com/Savidilsh/VespaSeg", type: "code" },
    ],
  },
  {
    id: "taai-2026",
    title: "When Extra Reliability Signals Hurt: Selective Activity Recognition under Unseen Fault Families",
    authors: "Nuwantha Senadhi Ranaweera, Savindu Dilshan Wickramasinghe, Thusith Wijewardena, and H.W.P. Sandeepa",
    venue: "TAAI 2026 — International Poster Session, Paper #185, Board IP-30",
    badge: "TAAI 2026 · Co-Author",
    summary:
      "Investigated selective activity recognition and reliability signals under unseen sensor fault families.",
    highlights: [
      "Conducted controlled experiments involving unseen sensor fault families.",
      "Interpreted empirical results with co-authors and performed follow-up validation tests of the team's conclusions.",
    ],
    technologies: ["Selective Prediction", "Activity Recognition", "Fault Tolerance", "Sensor Reliability"],
    links: [
      { label: "Conference Program", url: "https://taai2026.github.io/program.html#paper-185", type: "paper" },
    ],
  },
];

export const researchAndExperience = [
  {
    role: "Research Assistant, Computer Vision",
    organization: "Mohamed bin Zayed University of Artificial Intelligence (MBZUAI)",
    advisor: "Prof. Ian Reid",
    period: "Dec 2025 – May 2026",
    location: "Abu Dhabi, UAE",
    type: "Research",
    badge: "MBZUAI Research",
    image: "./images/projects/mbzuai-sayplan.svg",
    description:
      "Continued an existing partial implementation of SayPlan on a RealMan wheeled mobile manipulator equipped with a mobile base, robotic arms, and a head using ROS Noetic (building upon earlier work by Dr. Dong An).",
    points: [
      "Improved robot navigation smoothness and refined LLM system prompts using explicit abstention, negative constraints, quote-first grounding, and inline citations to reduce hallucinated and unsupported responses.",
      "Integrated speech-to-text (STT) and text-to-speech (TTS) functionality for voice-based robot interaction and spoken responses.",
      "Developed an automated 3D scene-graph generation pipeline using Hydra-based methods; investigated Grounding DINO, SAM, LLM-based verification, and 2D-to-3D projection.",
      "Evaluated alternative 3D segmentation methods and selected Mosaic3D as the final environment-specific 3D segmentation approach.",
      "Processed, combined, and refined indoor point clouds captured using a SkylandX 3D scanner with CloudCompare.",
      "Participated in a physical robot demonstration and handed over the scene-graph automation pipeline with segmentation and waypoint prediction substantially implemented.",
    ],
    technologies: [
      "SayPlan",
      "ROS Noetic",
      "RealMan Robotics",
      "Hydra & Mosaic3D",
      "Grounding DINO & SAM",
      "3D Scene Graphs",
      "CloudCompare",
      "STT / TTS",
    ],
    links: [
      { label: "RealMan Robot Implementation", url: "https://github.com/Savidilsh/real_man" },
      { label: "Original SayPlan Paper", url: "https://proceedings.mlr.press/v229/rana23a.html" },
    ],
  },
  {
    role: "Final-Year Research Project — StageVLN",
    organization: "University of Moratuwa (Four-member research team)",
    advisor: "Prof. Rohan Munasinghe",
    period: "2026 – Present",
    location: "Moratuwa, Sri Lanka",
    type: "Final-Year Research",
    badge: "Long-Horizon VLN",
    image: "./images/projects/stagevln.svg",
    description:
      "Investigating long-horizon Vision-Language Navigation (VLN) in complex 3D indoor environments, focusing on instruction grounding, navigation decisions, and reliable task completion.",
    points: [
      "Investigated navigation failure modes including premature STOP decisions, missed STOP decisions, and failures in grounding the current navigation goal.",
      "Designed and evaluated controlled interventions involving collision-aware replanning, STOP revalidation, bounded recovery, prompt modifications, and action-scheduling strategies.",
      "Conducted a 63-episode replication study covering 162 subtasks and analyzed 9,397 STOP-decision states, distinguishing oracle-assisted diagnostics from non-oracle navigation results.",
      "Investigated episodic visual memory across 91 validation tasks in 14 scenes, evaluating previously observed target information and the effect of visual-history length on navigation and premature stopping behaviour.",
    ],
    technologies: [
      "Vision-Language Navigation (VLN)",
      "Long-Horizon Planning",
      "Episodic Visual Memory",
      "3D Indoor Environments",
      "Failure Analysis",
    ],
    links: [
      { label: "StageVLN Research Repository", url: "https://github.com/FYP-VLN-Research" },
    ],
  },
];

export const competitions = [
  {
    title: "CODEFEST DevQuest 2026",
    award: "Second Place — Team ForceByte",
    medal: "🥈",
    badgeType: "winner",
    badgeText: "2nd Place · 2026",
    organization: "International Online Hackathon",
    date: "2026",
    category: "International Hackathon",
    description:
      "Secured Second Place as Team ForceByte in the CODEFEST DevQuest 2026 International Online Hackathon, delivering an end-to-end engineering solution under competitive time constraints.",
    skills: ["System Architecture", "Full-Stack AI", "Rapid Prototyping", "Team Execution"],
    link: "https://codefest.lk/devquest/",
  },
  {
    title: "IEEE Sri Lanka AI Challenge 2025",
    award: "Runner-up — Team Jaspern",
    medal: "🥈",
    badgeType: "winner",
    badgeText: "Runner-up · 2025",
    organization: "IEEE Sri Lanka Section",
    date: "2025",
    category: "National AI Competition",
    description:
      "Achieved Runner-up recognition as Team Jaspern in the IEEE Sri Lanka AI Challenge 2025, featured in the IEEE Sri Lanka Spotlight (December 2025).",
    skills: ["Artificial Intelligence", "Machine Learning", "Computer Vision", "Model Engineering"],
    link: "https://www.ieee.lk/spotlight/spotlight-december-2025",
  },
  {
    title: "AlgoXplore 1.0 CTF Competition",
    award: "Second Place Winner",
    medal: "🥈",
    badgeType: "winner",
    badgeText: "2nd Place · 2024",
    organization: "National Cybersecurity and Logic Competition",
    date: "2024",
    category: "Cybersecurity & Logic CTF",
    description:
      "Secured 2nd place in a nationwide cybersecurity and logic challenge, solving reverse engineering, cryptography, and algorithmic exploitation tasks.",
    skills: ["Cybersecurity", "Reverse Engineering", "Algorithmic Logic", "Cryptography"],
  },
  {
    title: "Code X Innovation Showcase",
    award: "Finalist",
    medal: "🏅",
    badgeType: "finalist",
    badgeText: "Finalist · 2025",
    organization: "Coding and Innovation Showcase",
    date: "2025",
    category: "Innovation & Coding",
    description:
      "Selected as a finalist in Code X 2025 for presenting innovative software engineering solutions and live technical prototypes.",
    skills: ["Innovation", "Software Engineering", "System Design", "Technical Pitch"],
  },
  {
    title: "MoraXtreme 9.0",
    award: "Finalist",
    medal: "🏅",
    badgeType: "finalist",
    badgeText: "Finalist · 2024",
    organization: "IEEE Student Branch — University of Moratuwa",
    date: "2024",
    category: "Competitive Programming",
    description:
      "Reached the finals of MoraXtreme 9.0, solving algorithmic problem sets spanning dynamic programming, graph theory, and optimized data structures.",
    skills: ["Algorithms", "Data Structures", "Dynamic Programming", "C++"],
    link: "https://www.ieee.lk/events/464484",
  },
  {
    title: "Robotic Design Competition",
    award: "Finalist",
    medal: "🤖",
    badgeType: "finalist",
    badgeText: "Finalist · 2024",
    organization: "University of Moratuwa",
    date: "2024",
    category: "Autonomous Robotics",
    description:
      "Finalist in the UoM Robotic Design Competition 2024, designing a custom coin-drop mechanism, power distribution board, chassis assembly, and C++ barcode-reading navigation routines.",
    skills: ["C++", "SolidWorks CAD", "Power Distribution", "Barcode Reading", "Autonomous Control"],
  },
];

export const education = [
  {
    institution: "University of Moratuwa",
    degree: "B.Sc. Engineering Honours in Electronic and Telecommunication Engineering",
    period: "Feb 2023 – Expected June 2027",
    location: "Moratuwa, Sri Lanka",
    gpa: "Current GPA: 3.84 / 4.00",
    honors: "Dean's List: Semesters 1, 2, 3, and 6",
    description:
      "Specializing in Computer Vision, Robotics, Embedded Systems, and Pattern Recognition while serving as Batch Representative (Semesters 4–7) and E-Club HR Pillar Head (Term 2026/27).",
    highlights: [
      "Dean's List recognition across Semesters 1, 2, 3, and 6",
      "Selected Coursework: Robotics (A), Pattern Recognition (A), Image Processing and Machine Vision (A−), Embedded Systems and Applications (A+)",
      "Final-Year Research (StageVLN) under Prof. Rohan Munasinghe",
    ],
  },
  {
    institution: "Richmond College, Galle",
    degree: "G.C.E. Advanced Level — Physical Science Stream",
    period: "2021",
    location: "Galle, Sri Lanka",
    gpa: "Z-Score: 2.41 (Four A grades)",
    honors: "Senior Prefect & District Commissioner's Cord in Scouting",
    description:
      "Achieved four A grades in the Physical Science stream alongside top institutional student leadership and scouting honors.",
    highlights: [
      "Four A grades with a 2.41 Z-score in Physical Science",
      "Senior Prefect at Richmond College",
      "Recipient of the District Commissioner's Cord in Scouting",
    ],
  },
];

export const projects = [
  {
    id: "autonomous-mobile-robot-slam",
    title: "Autonomous Mobile Robot (SLAM & State Estimation)",
    category: "Robotics & Autonomy",
    tags: ["C++", "EKF SLAM", "LakiBeam 1S LiDAR", "No-ROS", "Jetson Nano"],
    featured: true,
    images: ["./images/projects/amr-slam.svg"],
    summary:
      "Led a 10-member team developing an indoor autonomous mobile robot with LakiBeam 1S 2D LiDAR, scratch-built Extended Kalman Filter without ROS, and remote diagnostics UI.",
    description:
      "Led a 10-member engineering team at the University of Moratuwa developing an indoor autonomous mobile robot, contributing to component selection, system integration, and software development. Integrated a LakiBeam 1S 2D LiDAR, implemented an Extended Kalman Filter from scratch without ROS, and developed C++ mapping software alongside a remote diagnostics interface.",
    points: [
      "Led a 10-member multidisciplinary team through component selection, custom PCB/hardware integration, and software deployment.",
      "Integrated a LakiBeam 1S 2D LiDAR for real-time indoor environment scanning.",
      "Implemented an Extended Kalman Filter (EKF) from scratch in C++ without ROS for accurate state estimation.",
      "Developed C++ mapping software (`SimpleSLAM`) and a remote diagnostics interface.",
    ],
    technologies: ["C++", "Extended Kalman Filter", "LakiBeam 1S LiDAR", "SimpleSLAM", "Jetson Nano", "Custom PCB"],
    github: "https://github.com/AMR-Platform",
    secondaryLinks: [
      { label: "Mapping Code (SimpleSLAM)", url: "https://github.com/AMR-Platform/jetson_codebase/tree/HEAD/SimpleSLAM" },
      { label: "Remote Interface", url: "https://github.com/AMR-Platform/Interface" },
      { label: "Lower Controller", url: "https://github.com/AMR-Platform/lower_layer_controller" },
    ],
  },
  {
    id: "robotic-design-competition",
    title: "Competition Robot (2024)",
    category: "Robotics & Hardware",
    tags: ["C++", "Arduino Mega", "SolidWorks", "Barcode Reading", "Hardware Design"],
    featured: true,
    images: [
      "./images/projects/robot-hardware-1.jpg",
      "./images/projects/robot-hardware-2.jpg",
      "./images/projects/robot-cad-1.jpg",
      "./images/projects/robot-cad-2.jpg",
      "./images/projects/robot-cad-3.jpg",
    ],
    summary:
      "Finalist robot for the 2024 Robot Design and Competition at University of Moratuwa, featuring custom coin-drop mechanism, power distribution, and C++ navigation.",
    description:
      "Designed and built for the EN2533 Robot Design and Competition module at the University of Moratuwa. Engineered the coin-drop mechanism, full power distribution system, and two-layer acrylic SolidWorks chassis assembly, and implemented robot motion and barcode-reading routines in C++.",
    points: [
      "Designed the mechanical coin-drop mechanism, custom power distribution board, and two-layer chassis assembly.",
      "Built a SolidWorks-designed robotic arm and rack-and-pinion gripper driven by servo motors.",
      "Implemented robot motion control, line/maze navigation, and barcode-reading algorithms in C++.",
    ],
    technologies: ["C++", "SolidWorks", "Arduino Mega", "Power Distribution", "Barcode Reading", "Sensors"],
    github: "https://github.com/Savidilsh/Robotic-Design-Project",
  },
  {
    id: "smart-medibox",
    title: "Smart MediBox — IoT Medicine Reminder",
    category: "Embedded & IoT",
    tags: ["ESP32", "MQTT", "Embedded C++", "OLED", "Servo Control"],
    featured: true,
    images: ["./images/projects/smart-medibox.svg"],
    summary:
      "ESP32 firmware integrating configurable alarms, environmental sensing, an OLED interface, servo control, and MQTT communication.",
    description:
      "Developed complete ESP32 firmware integrating NTP-synchronized medicine alarms, DHT22 temperature/humidity and LDR light sensing, an SSD1306 OLED menu interface, servo-actuated dispensing, and bidirectional MQTT communication.",
    points: [
      "Integrated ESP32 with NTP time sync and up to 4 configurable alarms with snooze.",
      "Implemented MQTT telemetry publishing and remote servo/sampling configuration.",
      "Built a 128x64 OLED menu system with environmental warning LEDs and buzzer alerts.",
    ],
    technologies: ["ESP32", "Embedded C++", "MQTT", "OLED Display", "Servo Control", "DHT22"],
    github: "https://github.com/Savidilsh/Smart_medibox",
  },
  {
    id: "sri-lankan-anpr",
    title: "Sri Lankan Number Plate Recognition",
    category: "Computer Vision",
    tags: ["Python", "OpenCV", "Tesseract OCR", "ANPR"],
    featured: true,
    summary:
      "Number plate recognition system built with OpenCV and Tesseract OCR for both still images and real-time webcam video.",
    description:
      "Developed an Automatic Number Plate Recognition (ANPR) pipeline tailored for Sri Lankan vehicle plates using OpenCV and PyTesseract OCR, supporting batch image processing, province mapping, CSV logging, and live webcam video streams.",
    points: [
      "Localized yellow and white Sri Lankan number plates via color filtering and contour detection.",
      "Extracted alphanumeric characters with Tesseract OCR and mapped province prefixes.",
      "Logged detections with timestamps in CSV and rendered live bounding-box overlays.",
    ],
    technologies: ["Python", "OpenCV", "Tesseract OCR", "Computer Vision"],
    github: "https://github.com/Savidilsh/SriLankan-Number-Plate-Recognition",
  },
  {
    id: "agentic-ai-desktop-automation",
    title: "Desktop Automation and Local AI Agent",
    category: "AI & Agents",
    tags: ["Llama 3.2", "Ollama", "OCR", "PyAutoGUI", "Python"],
    featured: true,
    summary:
      "Integrated local Llama 3.2 inference through Ollama with OCR and PyAutoGUI to execute autonomous desktop automation commands.",
    description:
      "Built a local LLM-powered desktop automation agent combining Ollama (Llama 3.2) for natural-language command interpretation with OCR screen discovery and PyAutoGUI for deterministic mouse/keyboard workflow execution.",
    points: [
      "Integrated local Llama 3.2 inference via Ollama with zero cloud dependency.",
      "Combined screen OCR with PyAutoGUI to locate UI elements and execute multi-step desktop tasks.",
    ],
    technologies: ["Python", "Ollama", "Llama 3.2", "OCR", "PyAutoGUI"],
    github: "https://github.com/Savidilsh/Agentic-AI-for-Desktop-control",
  },
  {
    id: "qwen-lora-fine-tuning",
    title: "Qwen Model Fine-Tuning",
    category: "AI & LLMs",
    tags: ["LoRA", "4-bit Quantization", "Qwen", "PEFT", "IntelliHack"],
    featured: false,
    summary:
      "Experimented with LoRA and 4-bit quantization to adapt a Qwen language model for an IntelliHack challenge.",
    description:
      "Parameter-efficient fine-tuning of a Qwen language model using Low-Rank Adaptation (LoRA) and 4-bit quantization for the IntelliHack 5.0 LLM challenge.",
    points: [
      "Applied LoRA adapters and 4-bit quantization for memory-efficient LLM adaptation.",
      "Managed end-to-end dataset preprocessing, training, and evaluation.",
    ],
    technologies: ["Python", "LoRA", "4-bit Quantization", "PyTorch", "Hugging Face"],
    github: "https://github.com/Savidilsh/Intellihack_TeamX_Task3",
  },
  {
    id: "eventsync-fullstack",
    title: "EventSync Full-Stack Booking Platform",
    category: "Full-Stack Software",
    tags: ["React", "Java", "REST API", "Postman"],
    featured: false,
    summary:
      "Full-stack event booking system with React frontend, Java backend controllers, and documented Postman APIs.",
    description:
      "Collaborated on the CompanyD EventSync platform, implementing interactive frontend components, animation styling, and Java backend booking controller logic.",
    points: [
      "Implemented reactive frontend UI components and CSS animation workflows.",
      "Developed Java backend booking controller logic and REST API endpoints.",
    ],
    technologies: ["React", "JavaScript", "Java", "REST APIs", "Postman"],
    github: "https://github.com/CompanyD-EventSync",
    secondaryLinks: [
      { label: "Frontend", url: "https://github.com/CompanyD-EventSync/Frontend" },
      { label: "Backend", url: "https://github.com/CompanyD-EventSync/Backend" },
      { label: "Postman APIs", url: "https://github.com/CompanyD-EventSync/PostmanAPIs" },
    ],
  },
];

export const skillCategories = [
  {
    category: "Computer Vision & AI",
    description: "Multimodal grounding, open-vocabulary segmentation, and LLM adaptation",
    skills: [
      { name: "Vision-Language Models (VLMs)", level: "Research" },
      { name: "Large Language Models (LLMs)", level: "Advanced" },
      { name: "Florence-2 & MobileSAM", level: "Advanced" },
      { name: "Grounding DINO & SAM", level: "Advanced" },
      { name: "OpenCV & Image Segmentation", level: "Advanced" },
      { name: "Point-Cloud Processing", level: "Proficient" },
      { name: "LoRA & 4-bit Quantization", level: "Proficient" },
    ],
  },
  {
    category: "3D Vision & Robotics",
    description: "Mobile manipulation, 3D scene graphs, SLAM, and navigation",
    skills: [
      { name: "ROS Noetic & RealMan Robotics", level: "Research" },
      { name: "Hydra & Mosaic3D", level: "Research" },
      { name: "3D Scene Graphs & CloudCompare", level: "Proficient" },
      { name: "LiDAR Mapping & Navigation", level: "Advanced" },
      { name: "Extended Kalman Filtering (EKF)", level: "Advanced" },
      { name: "Vision-Language Navigation (VLN)", level: "Research" },
    ],
  },
  {
    category: "Programming & Embedded",
    description: "Core languages, microcontrollers, IoT telemetry, and hardware CAD",
    skills: [
      { name: "Python", level: "Advanced" },
      { name: "C++", level: "Advanced" },
      { name: "MATLAB", level: "Proficient" },
      { name: "ESP32 & MQTT", level: "Advanced" },
      { name: "Sensor Integration & PCB Design", level: "Proficient" },
      { name: "SolidWorks CAD", level: "Advanced" },
    ],
  },
];

export const leadership = [
  {
    role: "Human Resources (HR) Pillar Head",
    organization: "E-Club, University of Moratuwa",
    period: "Term 2026/27",
    description:
      "Leading the Human Resources pillar for the Entrepreneurship Club at the University of Moratuwa for Term 2026/27, overseeing member engagement and team operations.",
  },
  {
    role: "Batch Representative (Semesters 4–7)",
    organization: "University of Moratuwa",
    period: "2024 – Present",
    description:
      "Elected representative for the Electronic & Telecommunication Engineering batch, serving as liaison between faculty and students across Semesters 4 through 7.",
  },
  {
    role: "International Relations Panelist & Project Lead",
    organization: "AIESEC, University of Moratuwa",
    period: "2023 – 2024",
    description:
      "Served as International Relations Panelist (2023–2024) and led the Rooted 3.1 and Aquatica 3.2 projects.",
  },
  {
    role: "Co-Lead (Finnc) & Resource Partner (RobotNexus)",
    organization: "IEEE Student Branch, University of Moratuwa",
    period: "2024",
    description:
      "Co-led Finnc and served as a Resource Partner for the RobotNexus robotics initiative.",
  },
  {
    role: "Assistant Pillar Head (Admin & Secretarial)",
    organization: "Mora E-Sports",
    period: "2024",
    description:
      "Assistant Pillar Head for the Administration and Secretarial Pillar, coordinating documentation and event operations.",
  },
  {
    role: "Senior Prefect & Scout (District Commissioner's Cord)",
    organization: "Richmond College, Galle",
    period: "2019 – 2021",
    description:
      "Served as Senior Prefect and earned the District Commissioner's Cord in Scouting.",
  },
];

export const certifications = [
  { name: "C++ Programming", issuer: "SoloLearn", date: "Jun 2023" },
  { name: "MATLAB Onramp", issuer: "MathWorks", date: "Jun 2023" },
  { name: "Introduction to Generative AI", issuer: "Coursera", date: "May 2024" },
  { name: "Prompt Engineering Basics", issuer: "Coursera", date: "May 2024" },
  { name: "Introduction to Large Language Models", issuer: "Coursera", date: "May 2024" },
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Research", href: "#experience" },
  { name: "Publications", href: "#publications" },
  { name: "Projects", href: "#projects" },
  { name: "Awards", href: "#competitions" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];
