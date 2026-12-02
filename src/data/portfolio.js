// ALL content of the website lives in this one file. Edit here, the site updates.
export const profile = {
  name: "Aviral Sachdeva",
  bio: "Computer Science undergraduate building AI/ML systems, IoT hardware prototypes and scalable full-stack web applications. Focused on bridging edge hardware with cloud intelligence to solve real-world problems.",
  roles: ["AI/ML Engineer", "IoT Developer", "Full-Stack Developer", "President, FUSION Club"],
  email: "aviralsachdeva9@gmail.com",
};

export const categoryLabels = { ai: "AI & ML", iot: "IoT & Hardware", fullstack: "Full-Stack" };

export const skillGroups = [
  { title: "Languages", items: ["Python", "Java", "JavaScript", "C", "HTML", "CSS"] },
  { title: "Web & Backend", items: ["React.js (Vite)", "Node.js", "Express", "Flask", "FastAPI", "Bootstrap"] },
  { title: "AI / ML & Data Science", items: ["NumPy", "Pandas", "OpenCV", "Scikit-learn", "XGBoost", "YOLOv8", "CodeBERT", "Qiskit", "Gemini API", "Groq (LLaMA 3)"] },
  { title: "IoT & Embedded", items: ["Raspberry Pi 5", "Orange Pi", "ESP32", "ESP32-CAM", "Arduino UNO", "LoRa (Ra-02)", "ESP-NOW", "Blynk", "MAX30102", "DS18B20", "DHT22"] },
  { title: "Databases, Cloud & Tools", items: ["MySQL", "MongoDB Atlas", "Firebase", "Supabase", "AWS EC2", "Render", "Netlify", "Git/GitHub", "Linux"] },
];

export const projects = [
  { id: "neuromat", title: "NeuroMat", category: "iot", description: "Pressure and thermal screening mat for early diabetic foot ulcer detection.", tech: ["FSR", "NTC Thermistors", "Embedded IoT"], highlight: "Patent synopsis co-authored; pitched at GIMS for UP Govt seed funding; SIH 2026" },
  { id: "agrovon", title: "AgroVON 2.0", category: "iot", description: "Smart farming assistant and real-time agricultural IoT monitoring ecosystem.", tech: ["Raspberry Pi 5", "ESP32", "LoRa Ra-02", "React", "Firebase RTDB"], highlight: "SIH 2026 (SIH26180); 7th place at GLA Mathura Project Exhibition" },
  { id: "orange-pigeon", title: "Orange Pigeon", category: "ai", description: "Autonomous pigeon-deterrent system with a custom reinforcement learning environment.", tech: ["Orange Pi", "YOLOv8", "Flask", "PyTorch / OpenEnv"], highlight: "Patent synopsis co-authored; Scaler x Meta OpenEnv Hackathon (Team Codeverse)" },
  { id: "cipher-mesh", title: "Cipher-Mesh", category: "iot", description: "Air-gapped distributed storage vault across mesh-connected microcontroller nodes.", tech: ["ESP32", "ESP-NOW", "Shamir's Secret Sharing", "Merkle Trees"], highlight: "Led FUSION Club hardware security team" },
  { id: "code-reviewer", title: "AI Code Reviewer", category: "ai", description: "Automated GitHub pull-request code review pipeline.", tech: ["Node.js", "Octokit", "FastAPI", "CodeBERT", "GitHub Actions", "Groq LLaMA 3"], highlight: "End-to-end automated PR review system" },
  { id: "ats-screener", title: "AI ATS Resume Screener", category: "ai", description: "Automated resume screening and candidate evaluation web application.", tech: ["Python", "AI/ML", "AWS EC2"], highlight: "Built during Yinolite internship; deployed on a custom domain" },
  { id: "predictive", title: "Predictive Maintenance Portal", category: "ai", description: "Web portal for NASA C-MAPSS jet engine failure estimation.", tech: ["Python", "ML Models", "Web Dashboard"], highlight: "Built for Deviathon 2.0 (October 2026)" },
  { id: "pharma", title: "Pharma Drug Demand Forecasting", category: "ai", description: "Multi-model pharmaceutical demand forecasting and inventory optimisation pipeline.", tech: ["Python", "Scikit-learn", "Regression", "K-Means"], highlight: "Evaluated 7+ ML models with EOQ and reorder-point optimisation" },
  { id: "bloodlink", title: "BloodLink", category: "fullstack", description: "Real-time GPS medical SOS network matching emergency blood donors and receivers.", tech: ["Firebase Firestore", "Haversine Formula", "Web Stack"], highlight: "Location-based real-time emergency matching" },
  { id: "votex", title: "VoteX", category: "fullstack", description: "Online voting platform with a secure cloud-backed architecture.", tech: ["Web Stack", "MongoDB Atlas", "Render"], highlight: "Deployed live on Render" },
  { id: "hospital", title: "Hospital Patient Record System", category: "fullstack", description: "Relational database application for managing hospital patient records.", tech: ["Java", "MySQL"], highlight: "Academic coursework project" },
  { id: "health-monitor", title: "Real-Time Health Monitoring", category: "iot", description: "Hardware prototype for continuous pulse oximetry and body temperature tracking.", tech: ["Arduino UNO", "MAX30102", "DS18B20"], highlight: "Working embedded prototype" },
];

export const experience = [
  { period: "June 2026", title: "AI/ML Engineer Intern", place: "Yinolite", points: ["Built an AI-powered ATS Resume Screening web app and deployed it on AWS EC2 with a custom domain."] },
  { period: "2025 – Present", title: "President, FUSION Club", place: "GLA University, Greater Noida", points: ["Led six-member technical teams across IoT, robotics and drones.", "Organised a Raspberry Pi 5 workshop and launched the ANVESH '26 ideathon on Unstop (Oct 2026).", "Managed sponsorship outreach and innovation initiatives."] },
  { period: "2025 – 2029", title: "B.Tech in CSE (Core)", place: "GLA University, Greater Noida", points: ["CGPA 7.87 (First Year) | CPI 7.88"] },
  { period: "School", title: "Class 12th", place: "", points: ["74%"] },
  { period: "School", title: "Class 10th", place: "", points: ["84%"] },
];

export const achievements = [
  { title: "Patent Synopses", text: "Co-author of NeuroMat and Orange Pigeon.", date: "July 2026" },
  { title: "Seed Funding Pitch", text: "Pitched NeuroMat at GIMS for UP Government seed funding.", date: "Sept 2026" },
  { title: "Smart India Hackathon 2026", text: "Hardware proposals for AgroVON (SIH26180) and NeuroMat.", date: "2026" },
  { title: "Scaler x Meta OpenEnv", text: "Submitted the orange-pigeon RL environment as Team Codeverse.", date: "2026" },
  { title: "7th Place", text: "GLA University Mathura Project Exhibition for AgroVON.", date: "2026" },
  { title: "Hackathons & Programmes", text: "Deviathon 2.0, Smart Krishi, AI Summit, DAKSH SparkFest '25, HackwithBangalore 3.0, Hack Briven NeuroX, Summer Analytics 2026 (IIT Guwahati).", date: "2025–26" },
  { title: "Industry Exposure", text: "CII 3rd Multi-sectoral Manufacturing Conclave (New Delhi) and Industrial Workplace Strategy Workshop (Manesar).", date: "Aug 2026" },
];

// project count is calculated from the array, so it never goes out of date
export const stats = [
  { label: "Projects", value: projects.length },
  { label: "Patent Synopses", value: 2 },
  { label: "GitHub Repos", value: "20+" },
  { label: "Team Members Led", value: 6 },
];
