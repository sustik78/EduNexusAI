const studentProfiles = {
  aisha: {
    tier: "Moderate",
    score: 48,
    weakSubject: "Statistics",
    attendance: 74,
    assignments: 68,
    engagement: 58,
    summary: "Focus on practice-heavy revision and attendance recovery.",
    roadmap: [
      "Mon-Wed: 45 minutes of Statistics problem sets with spaced revision.",
      "Thu: Attend mentor check-in and review assignment feedback.",
      "Fri-Sat: Complete two timed mock sections and log confusion points."
    ]
  },
  rohan: {
    tier: "High Risk",
    score: 76,
    weakSubject: "Data Structures",
    attendance: 61,
    assignments: 49,
    engagement: 44,
    summary: "Immediate intervention needed around consistency, submissions, and concept gaps.",
    roadmap: [
      "Daily: 30-minute faculty-guided revision on arrays, trees, and recursion.",
      "Tue-Thu: Submit missing work in a monitored recovery sprint.",
      "Weekend: Peer-learning block plus one full-length coding quiz."
    ]
  },
  neha: {
    tier: "Excellent",
    score: 18,
    weakSubject: "Microeconomics",
    attendance: 91,
    assignments: 94,
    engagement: 88,
    summary: "Maintain strong momentum while deepening one lower-confidence subject.",
    roadmap: [
      "Mon: Review one microeconomics concept map and refine notes.",
      "Midweek: Attempt advanced case-based questions to stretch performance.",
      "Weekend: Mentor juniors or join a discussion group to reinforce mastery."
    ]
  }
};

const departments = [
  { name: "Computer Science", risk: 84 },
  { name: "Mechanical", risk: 56 },
  { name: "Electronics", risk: 61 },
  { name: "Civil", risk: 35 },
  { name: "Biotech", risk: 41 },
  { name: "Commerce", risk: 29 },
  { name: "Mathematics", risk: 67 },
  { name: "Humanities", risk: 24 }
];

const studentSelect = document.getElementById("student-select");
const riskTier = document.getElementById("risk-tier");
const riskScore = document.getElementById("risk-score");
const weakSubject = document.getElementById("weak-subject");
const attendanceValue = document.getElementById("attendance-value");
const assignmentValue = document.getElementById("assignment-value");
const engagementValue = document.getElementById("engagement-value");
const attendanceBar = document.getElementById("attendance-bar");
const assignmentBar = document.getElementById("assignment-bar");
const engagementBar = document.getElementById("engagement-bar");
const roadmapSummary = document.getElementById("roadmap-summary");
const roadmapList = document.getElementById("roadmap-list");
const heatmap = document.getElementById("heatmap");
const deptRisk = document.getElementById("dept-risk");
const dropoutRisk = document.getElementById("dropout-risk");
const engagementDelta = document.getElementById("engagement-delta");
const shuffleBtn = document.getElementById("shuffle-btn");

function setProfile(profileKey) {
  const profile = studentProfiles[profileKey];
  riskTier.textContent = profile.tier;
  riskScore.textContent = `${profile.score}%`;
  weakSubject.textContent = profile.weakSubject;

  attendanceValue.textContent = `${profile.attendance}%`;
  assignmentValue.textContent = `${profile.assignments}%`;
  engagementValue.textContent = `${profile.engagement}%`;

  attendanceBar.style.width = `${profile.attendance}%`;
  assignmentBar.style.width = `${profile.assignments}%`;
  engagementBar.style.width = `${profile.engagement}%`;

  roadmapSummary.textContent = profile.summary;
  roadmapList.innerHTML = profile.roadmap.map((item) => `<li>${item}</li>`).join("");
}

function riskColor(value) {
  if (value >= 70) return "linear-gradient(135deg, #b33434, #d95f2a)";
  if (value >= 45) return "linear-gradient(135deg, #c98a1f, #e0a11b)";
  return "linear-gradient(135deg, #1f7a7a, #55a8a8)";
}

function buildHeatmap(source) {
  heatmap.innerHTML = "";
  source.forEach((item, index) => {
    const cell = document.createElement("article");
    cell.className = "heat-cell";
    cell.style.background = riskColor(item.risk);
    cell.style.animationDelay = `${index * 60}ms`;
    cell.innerHTML = `<span>${item.name}</span><strong>${item.risk}%</strong>`;
    heatmap.appendChild(cell);
  });
}

function refreshDepartmentSignals() {
  const randomized = departments.map((item) => ({
    ...item,
    risk: Math.max(18, Math.min(92, item.risk + Math.round((Math.random() - 0.5) * 18)))
  }));

  const highest = [...randomized].sort((a, b) => b.risk - a.risk)[0];
  buildHeatmap(randomized);
  deptRisk.textContent = highest.name;
  dropoutRisk.textContent = `${(highest.risk / 10).toFixed(1)}%`;
  engagementDelta.textContent = `${highest.risk > 60 ? "+" : "-"}${Math.round(Math.random() * 14) + 4}%`;
}

studentSelect.addEventListener("change", (event) => setProfile(event.target.value));
shuffleBtn.addEventListener("click", refreshDepartmentSignals);

setProfile("aisha");
refreshDepartmentSignals();
