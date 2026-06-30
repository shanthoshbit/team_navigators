/* ═══════════════════════════════════════════════════
   SkillProof — script.js
   All mock data, animations, and interactive logic
   ═══════════════════════════════════════════════════ */

// ─── Mock Candidate Data ─────────────────────────
const candidates = [
  {
    name: "Arjun Krishnamurthy",
    initials: "AK",
    role: "Senior Full-Stack Engineer",
    overallScore: 84,
    skills: [
      {
        name: "Python",
        score: 92,
        tier: "verified",
        evidence: [
          { icon: "✓", text: "Redrob Proctored Python Assessment — 94th percentile (Score: 92/100)" },
          { icon: "✓", text: "340 commits across 6 Python repositories (2 years active)" },
          { icon: "✓", text: "Django REST framework used in 3 production projects" },
          { icon: "✓", text: "Strong interview response on decorators and metaclasses" }
        ]
      },
      {
        name: "React",
        score: 61,
        tier: "partial",
        evidence: [
          { icon: "✓", text: "Redrob Frontend & React Core Exam — 78th percentile (Score: 61/100)" },
          { icon: "✓", text: "78 commits in 2 React repos — mostly component-level changes" },
          { icon: "⚠", text: "No evidence of state management (Redux/Zustand) usage in connected repos" },
          { icon: "⚠", text: "Interview answer on hooks was surface-level" }
        ]
      },
      {
        name: "AWS",
        score: 38,
        tier: "self",
        evidence: [
          { icon: "⚠", text: "Claimed 'Expert' on profile but no AWS certifications found" },
          { icon: "⚠", text: "Only 4 commits referencing AWS SDK — all in starter templates" },
          { icon: "✗", text: "No Redrob proctored test or portfolio projects demonstrate cloud deployment" },
          { icon: "⚠", text: "Interview response on EC2 vs Lambda was vague" }
        ]
      },
      {
        name: "SQL",
        score: 78,
        tier: "verified",
        evidence: [
          { icon: "✓", text: "Redrob SQL Core Assessment — 88th percentile (Score: 78/100)" },
          { icon: "✓", text: "Complex queries database commits found in 4 connected repos" },
          { icon: "✓", text: "PostgreSQL schema design in portfolio project — normalized to 3NF" }
        ]
      },
      {
        name: "Machine Learning",
        score: 15,
        tier: "flagged",
        evidence: [
          { icon: "🚩", text: "Skill Verification: Failed to pass Redrob's Proctored ML Assessment (Score: 15/100)" },
          { icon: "🚩", text: "2 'ML certificates' from unverifiable issuer (certificate dates predate course launch)" },
          { icon: "✗", text: "Portfolio project 'ML Pipeline' is a direct fork of a tutorial repo with no modifications" },
          { icon: "✗", text: "Interview: could not explain difference between classification and regression" }
        ]
      },
      {
        name: "Docker",
        score: 71,
        tier: "partial",
        evidence: [
          { icon: "✓", text: "Redrob Docker Core test — 84th percentile (Score: 71/100)" },
          { icon: "✓", text: "Dockerfiles present in 5 repos — multi-stage builds used correctly" },
          { icon: "⚠", text: "No evidence of Kubernetes or cloud orchestration experience" }
        ]
      }
    ]
  },
  {
    name: "Priya Mehta",
    initials: "PM",
    role: "Data Engineer — 4 years experience",
    overallScore: 91,
    skills: [
      {
        name: "Python",
        score: 95,
        tier: "verified",
        evidence: [
          { icon: "✓", text: "Redrob Python Proctored Certification — 98th percentile (Score: 95/100)" },
          { icon: "✓", text: "812 commits across 14 Python repos (3+ years active contribution)" },
          { icon: "✓", text: "Maintainer of open-source ETL library with 4.6K GitHub stars" },
          { icon: "✓", text: "Advanced interview answers on asyncio, generators, and memory management" }
        ]
      },
      {
        name: "Apache Spark",
        score: 88,
        tier: "verified",
        evidence: [
          { icon: "✓", text: "Redrob Data Engineering Proctored Assessment — 92nd percentile (Score: 88/100)" },
          { icon: "✓", text: "PySpark used extensively in 3 repos — custom UDFs and optimized joins" },
          { icon: "✓", text: "Databricks Certified Associate — verified via issuer API link" }
        ]
      },
      {
        name: "SQL",
        score: 94,
        tier: "verified",
        evidence: [
          { icon: "✓", text: "Redrob SQL Expert Assessment — 95th percentile (Score: 94/100)" },
          { icon: "✓", text: "Advanced query patterns in commits: recursive CTEs, window functions" },
          { icon: "✓", text: "Designed star-schema data warehouse in portfolio project" }
        ]
      },
      {
        name: "AWS",
        score: 87,
        tier: "verified",
        evidence: [
          { icon: "✓", text: "Redrob Cloud Infrastructure Assessment — 91st percentile (Score: 87/100)" },
          { icon: "✓", text: "AWS Solutions Architect Associate — verified via Credly registry check" },
          { icon: "✓", text: "S3, Glue, Redshift, and Lambda used across 4 production repos" }
        ]
      },
      {
        name: "Kafka",
        score: 72,
        tier: "partial",
        evidence: [
          { icon: "✓", text: "Redrob Messaging Protocols test — 82nd percentile (Score: 72/100)" },
          { icon: "✓", text: "Kafka producer/consumer code in 2 repos — correct serialization" },
          { icon: "⚠", text: "No evidence of Kafka cluster administration or Schema Registry usage" }
        ]
      },
      {
        name: "Tableau",
        score: 45,
        tier: "self",
        evidence: [
          { icon: "⚠", text: "Claimed Tableau on résumé but completed no proctored assessments" },
          { icon: "⚠", text: "No Tableau dashboards public link or certifications submitted" },
          { icon: "✓", text: "Interview: demonstrated basic knowledge of calculated fields and expressions" }
        ]
      }
    ]
  }
];

// Recruiter comparison mock data
const recruiterCandidates = [
  { name: "Arjun K.", initials: "AK", skills: ["Python", "SQL", "Docker"], score: 84, tier: "Mostly Verified", tierClass: "tier-verified" },
  { name: "Priya M.", initials: "PM", skills: ["Python", "Spark", "AWS"], score: 91, tier: "Fully Verified", tierClass: "tier-verified" },
  { name: "Ravi S.", initials: "RS", skills: ["Java", "React", "AWS"], score: 67, tier: "Partially Verified", tierClass: "tier-partial" },
  { name: "Sneha D.", initials: "SD", skills: ["Python", "ML", "SQL"], score: 73, tier: "Partially Verified", tierClass: "tier-partial" }
];

// ─── Utility: Animate number from 0 to target ───
function animateValue(el, target, duration = 1200, prefix = "", suffix = "") {
  const start = performance.now();
  const from = 0;
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (target - from) * eased);
    el.textContent = prefix + current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ─── Utility: Animate radial SVG circle ──────────
function animateRadial(circleEl, target, circumference) {
  const offset = circumference - (target / 100) * circumference;
  circleEl.style.strokeDasharray = circumference;
  circleEl.style.strokeDashoffset = circumference;
  // Force reflow
  circleEl.getBoundingClientRect();
  circleEl.style.strokeDashoffset = offset;
}

// ─── Inject SVG gradient defs (for radials) ──────
function injectSVGDefs() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  svg.innerHTML = `
    <defs>
      <linearGradient id="radial-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3B82F6"/>
        <stop offset="100%" stop-color="#14B8A6"/>
      </linearGradient>
    </defs>`;
  document.body.prepend(svg);
}

// ─── Navbar: scroll effect + mobile toggle ───────
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  }, { passive: true });

  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("mobile-open");
    hamburger.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("mobile-open");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

// ─── Hero: animate score card on load ────────────
function initHeroAnimations() {
  const heroRadial = document.querySelector(".hero-radial .radial-fill");
  const heroVal = document.querySelector(".hero-visual .radial-value");
  if (!heroRadial || !heroVal) return;

  const target = parseInt(heroRadial.dataset.target);
  const circumference = 2 * Math.PI * 70; // r=70

  // Set stroke to use the gradient
  heroRadial.style.stroke = "url(#radial-gradient)";

  setTimeout(() => {
    animateRadial(heroRadial, target, circumference);
    animateValue(heroVal, target, 1400, "", "");

    // Animate mini bars
    document.querySelectorAll(".mini-fill").forEach(bar => {
      const t = parseInt(bar.dataset.target);
      bar.style.width = t + "%";
    });
    document.querySelectorAll(".mini-val").forEach(v => {
      const t = parseInt(v.dataset.target);
      animateValue(v, t, 1200, "", "%");
    });
  }, 400);
}

// ─── Intersection Observer for scroll animations ─
function initScrollAnimations() {
  const elements = document.querySelectorAll(".anim-fade");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  elements.forEach(el => observer.observe(el));

  // Steps line fill
  const stepsLine = document.querySelector(".steps-line-fill");
  if (stepsLine) {
    const stepsSection = document.getElementById("how-it-works");
    const stepsObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          stepsLine.style.width = "100%";
          document.querySelectorAll(".step").forEach(s => s.classList.add("in-view"));
          stepsObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    stepsObs.observe(stepsSection);
  }
}

// ─── Stat counter animations ─────────────────────
function initStatCounters() {
  const statNumbers = document.querySelectorAll(".stat-number");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const isDollar = el.classList.contains("stat-dollar");
        animateValue(el, target, 1400, isDollar ? "$" : "", "");
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => observer.observe(el));
}

// ─── Interactive Demo ────────────────────────────
let currentCandidateIndex = 0;

function initDemo() {
  const startBtn = document.getElementById("startAnalysis");
  const tryAnother = document.getElementById("tryAnother");

  startBtn.addEventListener("click", () => runAnalysis(currentCandidateIndex));
  tryAnother.addEventListener("click", () => {
    currentCandidateIndex = (currentCandidateIndex + 1) % candidates.length;
    runAnalysis(currentCandidateIndex);
  });
}

function runAnalysis(index) {
  const demoStart = document.getElementById("demoStart");
  const demoLoading = document.getElementById("demoLoading");
  const demoResults = document.getElementById("demoResults");
  const loaderBar = document.getElementById("loaderBar");
  const loaderStep = document.getElementById("loaderStep");

  // Show loading
  demoStart.classList.add("hidden");
  demoResults.classList.add("hidden");
  demoLoading.classList.remove("hidden");

  // Animate loading steps
  const steps = [
    { text: "Extracting skills from connected Redrob profile…", pct: 20 },
    { text: "Crawling GitHub repositories & portfolio assets…", pct: 45 },
    { text: "Verifying credentials against Redrob Certification API…", pct: 70 },
    { text: "Cross-referencing claims with proctored assessment logs…", pct: 90 },
    { text: "Compiling SkillProof Authenticity Report…", pct: 100 }
  ];

  let i = 0;
  loaderBar.style.width = "0%";

  function nextStep() {
    if (i < steps.length) {
      loaderStep.textContent = steps[i].text;
      loaderBar.style.width = steps[i].pct + "%";
      i++;
      setTimeout(nextStep, 500 + Math.random() * 300);
    } else {
      setTimeout(() => showResults(index), 300);
    }
  }
  setTimeout(nextStep, 200);
}

function showResults(index) {
  const demoLoading = document.getElementById("demoLoading");
  const demoResults = document.getElementById("demoResults");
  const candidate = candidates[index];

  demoLoading.classList.add("hidden");
  demoResults.classList.remove("hidden");

  // Header
  document.getElementById("candidateAvatar").textContent = candidate.initials;
  document.getElementById("candidateName").textContent = candidate.name;
  document.getElementById("candidateRole").textContent = candidate.role;

  // Overall score radial
  const overallFill = document.querySelector(".demo-overall-fill");
  const overallVal = document.querySelector(".demo-overall-val");
  const circumference = 2 * Math.PI * 52; // r=52

  overallFill.style.stroke = "url(#radial-gradient)";
  overallFill.dataset.target = candidate.overallScore;
  // Reset
  overallFill.style.strokeDashoffset = circumference;
  overallVal.textContent = "0";

  setTimeout(() => {
    animateRadial(overallFill, candidate.overallScore, circumference);
    animateValue(overallVal, candidate.overallScore, 1400);
  }, 100);

  // Skills
  const container = document.getElementById("skillsBreakdown");
  container.innerHTML = "";

  candidate.skills.forEach((skill, i) => {
    const tierLabel = { verified: "Fully Verified", partial: "Partially Verified", self: "Self-Reported", flagged: "⚠ Flagged" }[skill.tier];
    const tierClass = { verified: "tier-verified", partial: "tier-partial", self: "tier-self", flagged: "tier-flagged" }[skill.tier];
    const barColor = { verified: "#14B8A6", partial: "#F59E0B", self: "#94a3b8", flagged: "#EF4444" }[skill.tier];

    const row = document.createElement("div");
    row.className = "skill-row";
    row.innerHTML = `
      <div class="skill-main" role="button" tabindex="0" aria-expanded="false" aria-controls="evidence-${i}">
        <span class="skill-name">${skill.name}</span>
        <div class="skill-bar"><div class="skill-bar-fill" style="--fill-color:${barColor}; background:${barColor}" data-target="${skill.score}"></div></div>
        <span class="skill-pct" data-target="${skill.score}">0%</span>
        <span class="tier-badge ${tierClass}">${tierLabel}</span>
        <button class="skill-expand-btn" aria-label="Show evidence for ${skill.name}">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="6,9 12,15 18,9"/></svg>
        </button>
      </div>
      <div class="skill-evidence" id="evidence-${i}">
        <ul class="evidence-list">
          ${skill.evidence.map(e => `<li><span class="ev-icon">${e.icon}</span><span>${e.text}</span></li>`).join("")}
        </ul>
      </div>`;

    container.appendChild(row);

    // Animate bar fill
    const barFill = row.querySelector(".skill-bar-fill");
    const pctEl = row.querySelector(".skill-pct");
    setTimeout(() => {
      barFill.style.width = skill.score + "%";
      animateValue(pctEl, skill.score, 1000, "", "%");
    }, 200 + i * 120);

    // Toggle accordion
    const main = row.querySelector(".skill-main");
    const evidence = row.querySelector(".skill-evidence");
    const expandBtn = row.querySelector(".skill-expand-btn");

    function toggleEvidence() {
      const isOpen = evidence.classList.toggle("open");
      expandBtn.classList.toggle("open", isOpen);
      main.setAttribute("aria-expanded", isOpen);
    }

    main.addEventListener("click", toggleEvidence);
    main.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleEvidence(); } });
  });
}

// ─── Recruiter Table ─────────────────────────────
function initRecruiterTable() {
  const container = document.getElementById("recruiterRows");
  const sortScoreBtn = document.getElementById("sortScore");
  const sortNameBtn = document.getElementById("sortName");

  let sortBy = "score";

  function render() {
    const sorted = [...recruiterCandidates].sort((a, b) => {
      if (sortBy === "score") return b.score - a.score;
      return a.name.localeCompare(b.name);
    });

    container.innerHTML = sorted.map(c => `
      <div class="table-row" role="row">
        <div class="row-name">
          <div class="row-avatar">${c.initials}</div>
          <span class="row-name-text">${c.name}</span>
        </div>
        <div class="row-skills">
          ${c.skills.map(s => `<span class="row-skill-tag">${s}</span>`).join("")}
        </div>
        <span class="row-score">${c.score}%</span>
        <span class="row-tier ${c.tierClass}">${c.tier}</span>
      </div>`).join("");
  }

  sortScoreBtn.addEventListener("click", () => {
    sortBy = "score";
    sortScoreBtn.classList.add("active");
    sortNameBtn.classList.remove("active");
    render();
  });

  sortNameBtn.addEventListener("click", () => {
    sortBy = "name";
    sortNameBtn.classList.add("active");
    sortScoreBtn.classList.remove("active");
    render();
  });

  render();
}

// ─── Waitlist Modal ──────────────────────────────
function initModal() {
  const openBtn = document.getElementById("openWaitlist");
  const overlay = document.getElementById("waitlistModal");
  const closeBtn = document.getElementById("closeModal");
  const form = document.getElementById("waitlistForm");
  const formDiv = document.getElementById("modalForm");
  const successDiv = document.getElementById("modalSuccess");

  function open() {
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    // Reset state
    formDiv.classList.remove("hidden");
    successDiv.classList.add("hidden");
    form.reset();
  }

  function close() {
    overlay.classList.add("hidden");
    document.body.style.overflow = "";
  }

  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !overlay.classList.contains("hidden")) close(); });

  form.addEventListener("submit", e => {
    e.preventDefault();
    formDiv.classList.add("hidden");
    successDiv.classList.remove("hidden");
  });
}

// ─── Smooth scroll for anchor links ──────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: offsetTop, behavior: "smooth" });
      }
    });
  });
}

// ─── Init everything ─────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  injectSVGDefs();
  initNavbar();
  initHeroAnimations();
  initScrollAnimations();
  initStatCounters();
  initDemo();
  initRecruiterTable();
  initModal();
  initSmoothScroll();
});
