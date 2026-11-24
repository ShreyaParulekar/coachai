import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "software-engineering": prof(
    [
      s("programming", "Programming fundamentals", 3, ["coding", "software development", "algorithms"], ["mdn-learn", "python-tutorial"], "Every software role starts with writing and reasoning about code."),
      s("data-structures", "Data structures and algorithms", 3, ["dsa", "data structures", "algorithms", "problem solving"], [], "Efficient software depends on choosing the right structure for the problem."),
      s("debugging", "Debugging and testing", 2, ["debugging", "testing", "unit tests", "troubleshooting"], ["testing-library", "pytest"], "Most engineering time goes into finding and fixing faults, not writing new code."),
      s("version-control", "Git and collaboration", 2, ["git", "github", "version control", "code review"], ["git-book"], "Professional software is built by teams using version control and review."),
      s("system-design", "System design basics", 2, ["system design", "architecture", "scalability", "distributed systems"], [], "Larger systems require planning how parts connect and scale."),
      s("communication", "Technical communication", 1, ["documentation", "communication", "writing", "presentation"], [], "Code is read far more often than it is written; clarity matters."),
    ],
    [
      q("swe-bug", "debugging", "A function returns correct results in tests but fails in production only at scale. What do you check first?", ["Rewrite the function", "Logs, input sizes and resource limits under real load", "Delete the tests", "Change the programming language"], 1, "Differences between test and production usually come from scale, data or environment."),
      q("swe-complexity", "data-structures", "You must find duplicates in a list of a million items. Which approach is most efficient?", ["Nested loops comparing every pair", "Sort then scan adjacent items, or use a hash set", "Print every item", "Ask a colleague"], 1, "A hash set gives O(n) lookup; sorting gives O(n log n) — both beat O(n²)."),
      q("swe-git", "version-control", "Two teammates edited the same file and now have conflicts. What is the best practice?", ["Overwrite one version", "Communicate, resolve conflicts deliberately and commit in small increments", "Stop using Git", "Rename the file"], 1, "Small commits and early communication keep conflicts manageable."),
    ],
    [
      p("CLI utility", "Beginner", ["programming", "debugging"], "Build a small command-line tool (e.g., a file organiser or habit tracker) in any language. Practises programming fundamentals and debugging; needs only a terminal and an editor. Outcome: a tool you use daily."),
      p("Algorithm practice set", "Beginner", ["data-structures", "programming"], "Solve 30 standard problems (arrays, strings, hashing) with tests for each. Practises DSA and test-driven habits; needs a practice platform. Outcome: a public GitHub repo of solutions."),
      p("REST API service", "Intermediate", ["programming", "system-design", "version-control", "debugging"], "Build and document a small REST API with authentication, error handling and tests. Practises API design, security basics and testing; needs a framework and a database. Outcome: a deployed, documented API."),
      p("Team project with reviews", "Intermediate", ["version-control", "communication", "debugging"], "Contribute meaningfully to an open-source project: read issues, submit a reviewed PR. Practises collaboration, code review and communication; needs GitHub. Outcome: a merged contribution."),
      p("Distributed system design doc", "Expert", ["system-design", "data-structures", "communication"], "Design a system like a URL shortener or rate limiter: write an architecture doc covering data model, scaling and failure modes. Practises system design reasoning; needs no code, just rigour. Outcome: a doc a staff engineer would critique constructively."),
      p("Performance-optimised service", "Expert", ["system-design", "programming", "debugging"], "Take a working service and profile, optimise and benchmark it, documenting before/after metrics. Practises performance engineering; needs profiling tools and a load generator. Outcome: measurable improvement with evidence."),
    ],
  ),

  "mobile-developer": prof(
    [
      s("mobile-framework", "Mobile framework (Flutter, React Native or native)", 3, ["flutter", "react native", "android", "ios", "swift", "kotlin", "dart"], ["flutter-docs"], "Mobile careers centre on at least one cross-platform or native stack."),
      s("mobile-ui", "Mobile UI patterns", 3, ["mobile ui", "navigation", "gestures", "platform conventions", "material design", "human interface"], ["material"], "Good mobile apps follow platform conventions users already know."),
      s("state-management", "State management", 2, ["state management", "redux", "provider", "bloc", "viewmodel"], [], "App state must be predictable as screens and data grow."),
      s("apis-networking", "Networking and APIs", 2, ["apis", "rest", "json", "http", "offline"], ["mdn-http"], "Most apps are clients of backend services and must handle failure."),
      s("app-lifecycle", "App lifecycle and platform APIs", 2, ["lifecycle", "permissions", "push notifications", "background tasks"], [], "Platform behaviour (permissions, background limits) shapes the UX."),
      s("testing-debugging", "Mobile testing and debugging", 2, ["testing", "debugging", "emulator", "device testing", "crashlytics"], ["testing-library"], "Device fragmentation makes testing essential, not optional."),
    ],
    [
      q("mob-nav", "mobile-ui", "Users lose their place when switching tabs. What is the likely cause?", ["The phone is slow", "Navigation state is not preserved per tab", "The screen is too bright", "They typed the wrong password"], 1, "Each tab should keep its own navigation stack and scroll state."),
      q("mob-permission", "app-lifecycle", "Your app requests all permissions on first launch. What is the better approach?", ["Request everything upfront", "Ask only when the feature needs it, with context", "Never ask for permissions", "Hide the permission dialog"], 1, "Contextual, just-in-time permission requests convert far better and respect users."),
      q("mob-offline", "apis-networking", "A user's train ride kills connectivity mid-checkout. What should the app do?", ["Crash", "Queue the action or show a clear retry state and preserve entered data", "Delete the cart", "Pretend it succeeded"], 1, "Offline-first thinking — queueing and clear states — defines quality mobile UX."),
    ],
    [
      p("Habit tracker app", "Beginner", ["mobile-framework", "mobile-ui", "state-management"], "Build a simple habit tracker with local storage and daily check-offs. Practises framework basics, UI and state; needs Flutter/React Native and a device or emulator. Outcome: an installable app you use."),
      p("API-driven list app", "Beginner", ["apis-networking", "mobile-framework", "testing-debugging"], "Build an app that fetches, displays and refreshes data from a public API with loading and error states. Practises networking and UI states; needs a free API. Outcome: a polished list/detail experience."),
      p("Offline-first notes app", "Intermediate", ["state-management", "apis-networking", "app-lifecycle"], "Build a notes app that works fully offline and syncs when connectivity returns. Practises local databases, sync logic and lifecycle; needs a local DB and a backend. Outcome: reliable offline UX."),
      p("Push-notification feature", "Intermediate", ["app-lifecycle", "mobile-ui", "apis-networking"], "Add scheduled reminders with notifications and deep links into your app. Practises platform APIs and navigation; needs FCM/APNs setup. Outcome: timely, relevant notifications."),
      p("App store release", "Expert", ["app-lifecycle", "testing-debugging", "mobile-ui"], "Take an app to production: signing, store listing, privacy details, crash reporting and a staged rollout. Practises release engineering; needs developer accounts. Outcome: a live app with real users."),
      p("Accessibility audit fix", "Expert", ["mobile-ui", "testing-debugging"], "Audit your app with a screen reader, fix contrast, labels and focus order, and document improvements. Practises inclusive design; needs accessibility tools. Outcome: a measurably more accessible app."),
    ],
  ),

  "devops-engineer": prof(
    [
      s("cloud-platforms", "Cloud platforms (AWS, Azure or GCP)", 3, ["aws", "azure", "gcp", "cloud", "ec2", "s3"], ["aws-docs"], "Modern infrastructure runs on cloud platforms; knowing one deeply matters."),
      s("containers", "Containers and orchestration", 3, ["docker", "kubernetes", "k8s", "containers", "helm"], ["docker"], "Containers package applications; orchestration runs them at scale."),
      s("ci-cd", "CI/CD pipelines", 3, ["ci/cd", "jenkins", "github actions", "gitlab ci", "pipeline"], [], "Automated build-test-deploy pipelines are the backbone of fast, safe releases."),
      s("version-control", "Git and collaboration", 2, ["git", "github", "version control", "code review"], ["git-book"], "Pipelines and rollbacks are meaningless without disciplined version control."),
      s("infrastructure-as-code", "Infrastructure as code", 2, ["iac", "terraform", "cloudformation", "pulumi"], [], "Reproducible infrastructure is defined in code, not clicked in consoles."),
      s("monitoring", "Monitoring and observability", 2, ["monitoring", "logging", "metrics", "prometheus", "grafana", "datadog"], [], "You cannot operate what you cannot see; observability drives reliability."),
      s("scripting", "Scripting and automation", 2, ["bash", "python", "scripting", "automation", "linux"], ["ubuntu-cli"], "Automation removes toil and human error from operations."),
    ],
    [
      q("dev-deploy", "ci-cd", "A deploy fails halfway and leaves the service inconsistent. What is the root design flaw?", ["The developers are slow", "The deploy was not atomic or did not support rollback", "The server needs more RAM", "CI should be disabled"], 1, "Deployments must be atomic or reversible; partial deploys cause outages."),
      q("dev-secret", "infrastructure-as-code", "A database password is hardcoded in a deployment script. What should you do?", ["Leave it; it is private", "Move it to a secrets manager and rotate the exposed password", "Post it in chat for the team", "Rename the variable"], 1, "Secrets belong in dedicated stores, and exposed secrets must be rotated."),
      q("dev-scale", "containers", "Traffic doubles overnight and pods start crashing on one node. What do you investigate first?", ["The colour of the dashboard", "Resource requests/limits, node capacity and autoscaling rules", "Whether it is Friday", "The marketing budget"], 1, "Crashes under load usually trace to resource limits or missing autoscaling."),
    ],
    [
      p("Containerise an app", "Beginner", ["containers", "scripting"], "Write a Dockerfile and docker-compose file for a small app with a database. Practises containerisation and basic scripting; needs Docker Desktop. Outcome: one-command local stack."),
      p("Personal CI pipeline", "Beginner", ["ci-cd", "version-control"], "Add GitHub Actions that lint, test and build your project on every push. Practises pipeline design; needs a repo. Outcome: green checks on every commit."),
      p("Terraform a small stack", "Intermediate", ["infrastructure-as-code", "cloud-platforms"], "Define a small cloud stack (VM, storage, firewall) in Terraform and apply it. Practises IaC and cloud basics; needs a cloud account. Outcome: reproducible infrastructure."),
      p("Monitoring dashboard", "Intermediate", ["monitoring", "containers"], "Instrument an app with metrics and logs and build a Grafana/Prometheus dashboard with alerts. Practises observability; needs Prometheus or a hosted equivalent. Outcome: you are paged before users complain."),
      p("Zero-downtime deploy", "Expert", ["ci-cd", "containers", "cloud-platforms"], "Set up blue-green or rolling deploys with health checks and automatic rollback for a service. Practises release safety; needs a cloud environment. Outcome: deploys users never notice."),
      p("Disaster-recovery drill", "Expert", ["cloud-platforms", "infrastructure-as-code", "monitoring"], "Document and rehearse restoring a service from backups into a new region. Practises resilience engineering; needs IaC and backups. Outcome: a tested runbook with measured RTO."),
    ],
  ),

  "qa-engineer": prof(
    [
      s("test-design", "Test design and strategy", 3, ["test strategy", "test cases", "test planning", "coverage"], [], "Good testing is about what you choose to verify, not just how many tests you write."),
      s("automation", "Test automation", 3, ["automation", "selenium", "playwright", "cypress", "pytest", "automation framework"], ["testing-library"], "Automation scales verification; knowing when NOT to automate matters too."),
      s("bug-reporting", "Bug investigation and reporting", 2, ["bug reporting", "defects", "reproduction", "root cause"], [], "A precise bug report saves hours; a vague one wastes them."),
      s("api-testing", "API and integration testing", 2, ["api testing", "rest", "postman", "integration testing"], ["mdn-http"], "Most modern systems fail at their boundaries, not inside units."),
      s("exploratory", "Exploratory and usability testing", 2, ["exploratory testing", "usability", "manual testing", "session-based"], [], "Structured exploration finds the bugs scripts cannot anticipate."),
      s("ci-quality", "Quality in CI/CD", 1, ["ci/cd", "quality gates", "shift left", "flake"], [], "Quality checks embedded in pipelines catch regressions early."),
    ],
    [
      q("qa-flaky", "automation", "An automated test passes alone but fails in the suite. What is the most likely issue?", ["The app is perfect", "Shared state, timing or test-order dependence", "The CI server is haunted", "Delete the suite"], 1, "Intermittent failures almost always mean hidden dependencies or races."),
      q("qa-boundary", "test-design", "A form accepts age 0–150. Which test adds the most value?", ["That it renders", "Boundary values: -1, 0, 150, 151 and non-numeric input", "That the button is blue", "That the page loads twice"], 1, "Boundaries are where validation logic actually breaks."),
      q("qa-bug", "bug-reporting", "A user reports 'checkout is broken'. What do you need before reproducing?", ["Their exact steps, environment, data and expected vs actual result", "A new laptop", "More testers", "Nothing; start clicking"], 1, "Reproduction requires precise context; guessing wastes everyone's time."),
    ],
    [
      p("Test plan document", "Beginner", ["test-design", "bug-reporting"], "Write a test plan for a small app: scope, test cases with expected results, and exit criteria. Practises test design and documentation; needs the app and a spreadsheet. Outcome: a plan a team could execute."),
      p("Manual test charter", "Beginner", ["exploratory", "bug-reporting"], "Run a 60-minute exploratory session on a web app and file three well-formed bug reports. Practises exploration and reporting; needs a browser and a tracker. Outcome: reproducible, actionable bugs."),
      p("API test suite", "Intermediate", ["api-testing", "automation"], "Write automated API tests covering happy paths, auth failures and edge cases using Postman or pytest. Practises API testing and automation; needs an API and a runner. Outcome: a suite that runs in CI."),
      p("E2E UI automation", "Intermediate", ["automation", "ci-quality", "test-design"], "Build Playwright/Cypress tests for a critical user journey and wire them into CI. Practises UI automation and pipeline integration; needs a testable app. Outcome: regressions caught before release."),
      p("Performance smoke test", "Expert", ["api-testing", "test-design"], "Design and run load tests to find the breaking point of an API, documenting thresholds. Practises non-functional testing; needs k6 or JMeter. Outcome: documented performance limits."),
      p("Quality metrics review", "Expert", ["test-design", "ci-quality", "bug-reporting"], "Analyse a month of bug and test data to recommend where quality effort should go. Practises data-driven quality strategy; needs defect data. Outcome: a prioritised quality roadmap."),
    ],
  ),

  "web-platform": prof(
    [
      s("html-css", "HTML & CSS", 3, ["html", "css", "tailwind", "responsive"], ["mdn-learn", "web-dev"], "The platform every web role builds on."),
      s("javascript", "JavaScript", 3, ["javascript", "js", "typescript", "es6"], ["mdn-learn", "ts-handbook"], "Browser interactivity is written in JavaScript/TypeScript."),
      s("performance", "Web performance", 3, ["performance", "core web vitals", "lighthouse", "rendering"], ["web-dev"], "Speed is a feature; performance specialists make it measurable."),
      s("accessibility", "Web accessibility", 2, ["accessibility", "a11y", "wcag", "aria"], ["wai"], "Accessibility is both a legal expectation and good engineering."),
      s("seo", "SEO fundamentals", 1, ["seo", "meta tags", "structured data", "crawlability"], [], "Platform choices affect how content is discovered."),
      s("tooling", "Build tools and bundlers", 1, ["webpack", "vite", "bundlers", "npm", "node"], ["node-learn"], "Modern web tooling shapes what ships."),
    ],
    [
      q("wp-vitals", "performance", "A page's Largest Contentful Paint is 5s on mobile. What is the first thing to check?", ["The footer colour", "Whether large images/fonts block rendering and whether the server is slow", "The domain name", "The favicon"], 1, "LCP is dominated by the largest render-blocking resource and server response."),
      q("wp-semantic", "html-css", "Screen-reader users cannot tell a nav from content. What fixes it?", ["Bigger text", "Semantic landmarks: <nav>, <main>, headings in order", "More colours", "A captcha"], 1, "Semantic HTML conveys structure to assistive technology for free."),
      q("wp-cache", "performance", "Static assets change rarely but users re-download them every visit. What helps?", ["Nothing", "Long-lived caching headers and content-hashed filenames", "Disable CSS", "Add more scripts"], 1, "Immutable caching with hashed names gives fast repeat visits safely."),
    ],
    [
      p("Performance audit report", "Beginner", ["performance", "html-css"], "Audit a real website with Lighthouse, identify the top three issues and write fixes. Practises measurement and prioritisation; needs Chrome DevTools. Outcome: an actionable report."),
      p("Accessible component", "Beginner", ["accessibility", "html-css", "javascript"], "Build a keyboard-navigable dropdown or modal meeting WCAG AA. Practises semantics, focus management and ARIA; needs a browser. Outcome: a component screen readers handle correctly."),
      p("Core Web Vitals sprint", "Intermediate", ["performance", "tooling"], "Take a site from poor to good CWV: optimise images, defer scripts, fix layout shift. Practises applied performance; needs a staging site. Outcome: documented before/after scores."),
      p("CMS content model", "Intermediate", ["seo", "html-css", "tooling"], "Design a content model and templates for a small site in a CMS or static generator. Practises structured content and templating; needs a CMS account. Outcome: editors can publish without breaking layout."),
      p("Rendering architecture doc", "Expert", ["performance", "javascript", "tooling"], "Compare SSR/SSG/CSR for a content-heavy product and write a recommendation with trade-offs. Practises architecture judgement; needs examples. Outcome: a decision doc stakeholders can act on."),
      p("Web platform talk", "Expert", ["performance", "accessibility", "tooling"], "Present a 15-minute internal talk on a web platform topic (e.g., view transitions, container queries) with demos. Practises technical communication; needs slides. Outcome: a recorded, peer-reviewed talk."),
    ],
  ),

  "systems-infrastructure": prof(
    [
      s("programming-systems", "Systems programming (C/C++/Rust/Go)", 3, ["c", "c++", "rust", "go", "systems programming", "low level"], ["python-tutorial"], "Infrastructure software is written close to the hardware."),
      s("databases", "Databases and storage", 3, ["sql", "postgres", "mysql", "database", "storage engines", "redis"], ["postgres-tutorial"], "Nearly every system persists or serves data."),
      s("networking", "Networking fundamentals", 2, ["networking", "tcp", "http", "dns", "sockets", "linux"], ["ubuntu-cli", "mdn-http"], "Distributed systems are networks of failure modes."),
      s("os-concepts", "Operating systems concepts", 2, ["os", "linux", "memory", "concurrency", "processes", "kernel"], ["ubuntu-cli"], "Threads, memory and processes underpin everything servers do."),
      s("debugging-systems", "Systems debugging", 2, ["debugging", "profiling", "tracing", "performance"], [], "Low-level bugs are found with tools, not guesses."),
      s("distributed", "Distributed systems basics", 1, ["distributed systems", "consensus", "replication", "consistency"], [], "Scale introduces partitions, retries and ordering problems."),
    ],
    [
      q("sys-deadlock", "os-concepts", "Two services each hold a lock the other needs. What is this called and what helps?", ["A cache hit", "Deadlock; timeouts, lock ordering and deadlock detection", "A race condition only", "Normal behaviour"], 1, "Deadlocks need prevention (ordering) or detection/recovery (timeouts)."),
      q("sys-db", "databases", "A query scans a million rows to return ten. What is the most likely fix?", ["Buy a bigger server", "Add an index on the filtered/sorted columns", "Run it hourly instead", "Remove the WHERE clause"], 1, "Indexes exist precisely to avoid full scans."),
      q("sys-consistency", "distributed", "A payment is deducted twice after a client retries on timeout. What design principle was violated?", ["Encryption", "Idempotency", "Compression", "Caching"], 1, "Retries are normal; operations must be idempotent so repeats are safe."),
    ],
    [
      p("CLI tool in Rust/Go", "Beginner", ["programming-systems", "os-concepts"], "Write a small CLI tool (log analyser, file watcher) in Rust or Go. Practises systems programming and OS APIs; needs a compiler. Outcome: a fast, correct utility."),
      p("SQL tuning exercise", "Beginner", ["databases"], "Take a slow query on sample data, read its plan, add indexes and measure the improvement. Practises query optimisation; needs PostgreSQL. Outcome: documented before/after timings."),
      p("Network service from scratch", "Intermediate", ["networking", "programming-systems"], "Implement a small TCP or HTTP service with proper error handling and tests. Practises sockets and protocols; needs a language runtime. Outcome: a service other tools can call."),
      p("Concurrency-safe worker", "Intermediate", ["os-concepts", "databases", "debugging-systems"], "Build a worker pool processing jobs with correct locking and graceful shutdown. Practises concurrency and resource management; needs threads/async. Outcome: no deadlocks under load."),
      p("Mini database project", "Expert", ["databases", "programming-systems", "distributed"], "Implement a tiny key-value store with persistence, compaction and a wire protocol. Practises storage engines end to end; needs a systems language. Outcome: a working store with tests."),
      p("Performance deep-dive", "Expert", ["debugging-systems", "os-concepts", "distributed"], "Profile a real bottleneck (allocation, lock contention, I/O), fix it and present flame graphs. Practises systems performance; needs perf tooling. Outcome: measurable improvement with evidence."),
    ],
  ),

  "engineering-practices": prof(
    [
      s("technical-leadership", "Technical leadership", 3, ["leadership", "mentoring", "technical direction", "staff engineer"], [], "Senior engineers multiply a team's output through direction and mentorship."),
      s("system-design", "System architecture", 3, ["architecture", "system design", "trade-offs", "scalability"], [], "Architecture decisions shape every team that follows."),
      s("delivery", "Delivery and estimation", 2, ["estimation", "roadmaps", "prioritisation", "agile", "delivery"], [], "Reliable delivery requires honest scoping and dependency management."),
      s("communication", "Cross-functional communication", 2, ["communication", "stakeholders", "writing", "presentations"], [], "Leaders translate between technical and business languages."),
      s("hiring", "Hiring and team building", 1, ["hiring", "interviews", "team building", "1:1s"], [], "Team quality compounds; hiring and coaching are leverage."),
      s("incident", "Incident management", 2, ["incidents", "on-call", "postmortems", "reliability"], [], "How a team handles failure defines its reliability culture."),
    ],
    [
      q("ep-estimate", "delivery", "A stakeholder asks for a date on an ambiguous feature. What do you do?", ["Give a number immediately", "Break it down, state assumptions and give a range with confidence", "Refuse to estimate", "Double whatever you first thought"], 1, "Good estimation exposes uncertainty and assumptions explicitly."),
      q("ep-decision", "system-design", "Two architecture options both work; one is simpler now, one scales later. How do you choose?", ["Always pick the scalable one", "Decide based on current scale, team skills and reversibility cost", "Flip a coin", "Let the loudest person decide"], 1, "Architecture is a trade-off exercise grounded in context, not fashion."),
      q("ep-incident", "incident", "A production outage is caused by a change you approved. What is the best post-incident action?", ["Blame the author", "Run a blameless postmortem focused on systemic fixes", "Hide the postmortem", "Add a bigger alert"], 1, "Blameless postmortems fix systems; blame fixes nothing."),
    ],
    [
      p("Technical design doc", "Beginner", ["system-design", "communication", "delivery"], "Write an RFC-style design doc for a small feature: problem, options, decision, risks. Practises architecture communication; needs a real project context. Outcome: a doc reviewers can critique."),
      p("Mentorship session plan", "Beginner", ["technical-leadership", "communication"], "Plan and run three mentoring sessions for a junior engineer: goals, exercises, feedback. Practises coaching; needs a mentee. Outcome: documented growth in their work."),
      p("Incident postmortem", "Intermediate", ["incident", "communication", "system-design"], "Write a blameless postmortem for a real or simulated incident with action items and owners. Practises reliability culture; needs incident data. Outcome: fixes that prevent recurrence."),
      p("Delivery roadmap", "Intermediate", ["delivery", "communication", "technical-leadership"], "Build a quarter roadmap for a team: themes, milestones, dependencies and explicit trade-offs. Practises planning and stakeholder communication; needs team context. Outcome: a roadmap the team owns."),
      p("Architecture review", "Expert", ["system-design", "technical-leadership", "communication"], "Lead a review of a system design, probing failure modes and documenting the decision record. Practises architecture leadership; needs a real system. Outcome: a decision record with rationale."),
      p("Team health retrospective", "Expert", ["technical-leadership", "hiring", "communication"], "Facilitate a team-health review: workload, skills gaps, processes and a 90-day improvement plan. Practises people leadership; needs a real team. Outcome: an agreed improvement plan."),
    ],
  ),

  "computer-science-research": prof(
    [
      s("research-methods", "Research methodology", 3, ["research methods", "experiments", "hypotheses", "evaluation"], [], "CS research is only credible with rigorous method and honest evaluation."),
      s("programming-research", "Research programming", 3, ["python", "c++", "research code", "prototyping"], ["python-tutorial"], "Prototypes and benchmarks are how ideas become evidence."),
      s("mathematics", "Formal methods and math", 2, ["math", "algorithms", "complexity", "logic", "proofs"], ["khan-linear-algebra"], "Formal rigour separates research from tinkering."),
      s("literature", "Literature review and writing", 2, ["literature review", "academic writing", "papers", "citations"], [], "Positioning work requires knowing what came before."),
      s("systems-knowledge", "Systems and ML knowledge", 2, ["machine learning", "systems", "compilers", "databases"], ["google-mlcc"], "Most CS research builds on systems or learning foundations."),
      s("collaboration", "Collaboration and presentation", 1, ["collaboration", "presentations", "workshops", "open source"], [], "Research advances through shared artefacts and community."),
    ],
    [
      q("csr-baseline", "research-methods", "Your new algorithm beats the baseline on one dataset. What is missing?", ["Nothing; ship it", "Multiple datasets, statistical significance and ablations", "A longer title", "More slides"], 1, "Single-dataset wins are anecdotes; robust claims need breadth and significance."),
      q("csr-repro", "programming-research", "A reviewer cannot reproduce your result. What should you have provided?", ["Just the paper", "Code, data splits, seeds and exact environment details", "A bigger model", "A faster computer"], 1, "Reproducibility is a deliverable: code, data and environment."),
      q("csr-scope", "literature", "Your 'novel' method appears in a 2019 paper you missed. What went wrong?", ["Nothing", "The literature review was incomplete before the method was designed", "The year was wrong", "Peer review is broken"], 1, "Related work must be surveyed before claiming novelty."),
    ],
    [
      p("Reproduce a paper", "Beginner", ["programming-research", "research-methods"], "Pick a small ML or systems paper, reproduce its key result and document differences. Practises research skills; needs code access. Outcome: a replication note."),
      p("Benchmark suite", "Beginner", ["programming-research", "research-methods", "mathematics"], "Build a benchmark comparing three approaches on a task, with proper metrics. Practises evaluation rigour; needs a dataset. Outcome: a reusable benchmark."),
      p("Literature survey", "Intermediate", ["literature", "research-methods", "collaboration"], "Survey 20 papers in a subfield and write a 3,000-word survey identifying open problems. Practises synthesis; needs library access. Outcome: a publishable survey draft."),
      p("Workshop paper", "Intermediate", ["research-methods", "programming-research", "literature"], "Run a small novel experiment and write a 4-page workshop paper with artefacts. Practises the full research cycle; needs a venue deadline. Outcome: a submitted paper."),
      p("Open-source research artefact", "Expert", ["programming-research", "collaboration", "research-methods"], "Release a well-documented artefact (dataset, tool or code) accompanying a research idea. Practises research impact; needs documentation standards. Outcome: an artefact others cite."),
      p("Grant or PhD proposal", "Expert", ["literature", "research-methods", "literature", "collaboration"], "Write a research proposal with problem statement, method, timeline and budget justification. Practises research leadership; needs a real topic. Outcome: a fundable proposal."),
    ],
  ),
};
