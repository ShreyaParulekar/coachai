import { roleContexts } from "./skilllens/taxonomy";
import { assessmentProfiles } from "./skilllens/profiles";
import type { AssessmentProfile, CareerTrack, ResourceDef } from "./skilllens/types";

/**
 * SkillLens career tracks. Skills, scenario questions and projects are editorial content written for
 * self-assessment; resources link to official documentation or established free learning platforms.
 */

export const resources: Record<string, ResourceDef> = {
  "mdn-learn": {
    id: "mdn-learn",
    title: "Learn web development",
    provider: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
  },
  "mdn-http": {
    id: "mdn-http",
    title: "HTTP guide",
    provider: "MDN Web Docs",
    url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
  },
  "web-dev": {
    id: "web-dev",
    title: "Learn CSS, performance and more",
    provider: "web.dev (Google)",
    url: "https://web.dev/learn",
  },
  "react-docs": { id: "react-docs", title: "Learn React", provider: "react.dev", url: "https://react.dev/learn" },
  "ts-handbook": {
    id: "ts-handbook",
    title: "The TypeScript Handbook",
    provider: "typescriptlang.org",
    url: "https://www.typescriptlang.org/docs/handbook/intro.html",
  },
  wai: {
    id: "wai",
    title: "WCAG overview",
    provider: "W3C Web Accessibility Initiative",
    url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
  },
  "git-book": { id: "git-book", title: "Pro Git book", provider: "git-scm.com", url: "https://git-scm.com/book/en/v2" },
  "testing-library": {
    id: "testing-library",
    title: "Testing Library docs",
    provider: "testing-library.com",
    url: "https://testing-library.com/docs/",
  },
  "python-tutorial": {
    id: "python-tutorial",
    title: "The Python Tutorial",
    provider: "Python Software Foundation",
    url: "https://docs.python.org/3/tutorial/",
  },
  "node-learn": {
    id: "node-learn",
    title: "Learn Node.js",
    provider: "nodejs.org",
    url: "https://nodejs.org/en/learn",
  },
  "postgres-tutorial": {
    id: "postgres-tutorial",
    title: "PostgreSQL tutorial",
    provider: "PostgreSQL Global Development Group",
    url: "https://www.postgresql.org/docs/current/tutorial.html",
  },
  owasp: {
    id: "owasp",
    title: "OWASP Top 10",
    provider: "OWASP Foundation",
    url: "https://owasp.org/www-project-top-ten/",
  },
  docker: {
    id: "docker",
    title: "Docker: Get started",
    provider: "Docker Docs",
    url: "https://docs.docker.com/get-started/",
  },
  pytest: { id: "pytest", title: "pytest documentation", provider: "pytest.org", url: "https://docs.pytest.org/" },
  "ubuntu-cli": {
    id: "ubuntu-cli",
    title: "The Linux command line for beginners",
    provider: "Ubuntu",
    url: "https://ubuntu.com/tutorials/command-line-for-beginners",
  },
  "excel-help": {
    id: "excel-help",
    title: "Excel help and learning",
    provider: "Microsoft Support",
    url: "https://support.microsoft.com/en-us/excel",
  },
  "khan-stats": {
    id: "khan-stats",
    title: "Statistics and probability",
    provider: "Khan Academy",
    url: "https://www.khanacademy.org/math/statistics-probability",
  },
  "khan-linear-algebra": {
    id: "khan-linear-algebra",
    title: "Linear algebra",
    provider: "Khan Academy",
    url: "https://www.khanacademy.org/math/linear-algebra",
  },
  "power-bi": {
    id: "power-bi",
    title: "Power BI documentation",
    provider: "Microsoft Learn",
    url: "https://learn.microsoft.com/en-us/power-bi/",
  },
  pandas: {
    id: "pandas",
    title: "pandas: Getting started",
    provider: "pandas.pydata.org",
    url: "https://pandas.pydata.org/docs/getting_started/index.html",
  },
  "data-gov-in": {
    id: "data-gov-in",
    title: "Open Government Data Platform India",
    provider: "Government of India",
    url: "https://www.data.gov.in/",
  },
  "kaggle-learn": {
    id: "kaggle-learn",
    title: "Kaggle Learn courses",
    provider: "Kaggle",
    url: "https://www.kaggle.com/learn",
  },
  sklearn: {
    id: "sklearn",
    title: "scikit-learn: Getting started",
    provider: "scikit-learn.org",
    url: "https://scikit-learn.org/stable/getting_started.html",
  },
  "google-mlcc": {
    id: "google-mlcc",
    title: "Machine Learning Crash Course",
    provider: "Google for Developers",
    url: "https://developers.google.com/machine-learning/crash-course",
  },
  pytorch: {
    id: "pytorch",
    title: "PyTorch tutorials",
    provider: "pytorch.org",
    url: "https://pytorch.org/tutorials/",
  },
  nptel: { id: "nptel", title: "NPTEL online courses", provider: "IITs and IISc (NPTEL)", url: "https://nptel.ac.in/" },
  nngroup: {
    id: "nngroup",
    title: "UX research and design articles",
    provider: "Nielsen Norman Group",
    url: "https://www.nngroup.com/articles/",
  },
  "figma-help": {
    id: "figma-help",
    title: "Figma Learn and help centre",
    provider: "Figma",
    url: "https://help.figma.com/",
  },
  material: { id: "material", title: "Material Design 3", provider: "Google", url: "https://m3.material.io/" },
  "laws-of-ux": { id: "laws-of-ux", title: "Laws of UX", provider: "lawsofux.com", url: "https://lawsofux.com/" },
};

type SeedTrack = Omit<CareerTrack, "industryId" | "industryTitle" | "specializationId" | "specializationTitle">;

const seedTracks: SeedTrack[] = [
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    aliases: [
      "frontend",
      "front-end",
      "front end",
      "web developer",
      "web dev",
      "react developer",
      "ui developer",
      "ui engineer",
    ],
    summary: "Builds the parts of websites and web apps that people see and use, in HTML, CSS and JavaScript.",
    skills: [
      {
        id: "html-css",
        name: "HTML & CSS",
        weight: 3,
        aliases: ["html", "css", "html5", "css3", "tailwind", "sass", "bootstrap"],
        resources: ["mdn-learn", "web-dev"],
      },
      {
        id: "javascript",
        name: "JavaScript",
        weight: 3,
        aliases: ["javascript", "js", "es6"],
        resources: ["mdn-learn"],
      },
      {
        id: "react",
        name: "A UI framework (React, Vue or Angular)",
        weight: 2,
        aliases: ["react", "reactjs", "react.js", "next.js", "nextjs", "vue", "angular", "svelte"],
        resources: ["react-docs"],
      },
      { id: "typescript", name: "TypeScript", weight: 2, aliases: ["typescript", "ts"], resources: ["ts-handbook"] },
      {
        id: "accessibility",
        name: "Web accessibility",
        weight: 2,
        aliases: ["accessibility", "a11y", "wcag", "aria"],
        resources: ["wai"],
      },
      {
        id: "git",
        name: "Git and GitHub",
        weight: 2,
        aliases: ["git", "github", "gitlab", "version control"],
        resources: ["git-book"],
      },
      {
        id: "testing",
        name: "Automated testing",
        weight: 1,
        aliases: ["testing", "jest", "vitest", "cypress", "playwright", "testing library"],
        resources: ["testing-library"],
      },
      {
        id: "performance",
        name: "Web performance",
        weight: 1,
        aliases: ["performance", "web vitals", "lighthouse", "seo"],
        resources: ["web-dev"],
      },
    ],
    questions: [
      {
        id: "fe-a11y-button",
        skill: "accessibility",
        prompt:
          "A teammate made a clickable <div> that opens a menu. Keyboard users cannot reach it. What is the best fix?",
        options: [
          "Add cursor: pointer to the div",
          "Replace it with a <button> element",
          "Add a title attribute",
          "Make the text larger",
        ],
        answer: 1,
        explanation:
          "A native <button> is focusable, works with Enter and Space and is announced as a button by screen readers.",
      },
      {
        id: "fe-js-map",
        skill: "javascript",
        prompt: "What does [1, 2, 3].map((n) => n * 2) return?",
        options: ["A new array [2, 4, 6]", "The number 12", "undefined", "Nothing; it changes the original array"],
        answer: 0,
        explanation: "map() returns a new array and leaves the original unchanged.",
      },
      {
        id: "fe-css-grid",
        skill: "html-css",
        prompt: "Cards should show in one column on phones and three columns on desktop. What is the best approach?",
        options: ["Fixed pixel widths", "CSS Grid with media queries", "An HTML table", "A separate mobile website"],
        answer: 1,
        explanation: "CSS Grid with breakpoints adapts one layout to every screen size.",
      },
      {
        id: "fe-react-key",
        skill: "react",
        prompt: "Why should list items rendered with map() in React have a stable key?",
        options: [
          "Keys apply styles",
          "React uses keys to match items between renders and keep their state",
          "Keys are needed for SEO",
          "Keys reduce download size",
        ],
        answer: 1,
        explanation:
          "Stable keys let React tell which item changed, moved or was removed, so state stays with the right item.",
      },
    ],
    projects: [
      {
        title: "Accessible personal portfolio",
        description: "A responsive site with semantic HTML, keyboard support and a Lighthouse audit you can explain.",
        skills: ["html-css", "accessibility", "performance"],
        level: "Beginner",
      },
      {
        title: "Exam deadline tracker",
        description:
          "A React and TypeScript app that saves exams in localStorage, sorts deadlines and has component tests.",
        skills: ["react", "typescript", "javascript", "testing"],
        level: "Intermediate",
      },
      {
        title: "Open-source contribution",
        description: "Fix a documented bug in a frontend project on GitHub and get the pull request reviewed.",
        skills: ["git", "javascript"],
        level: "Intermediate",
      },
    ],
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    aliases: [
      "backend",
      "back-end",
      "back end",
      "software engineer",
      "software developer",
      "sde",
      "api developer",
      "java developer",
      "python developer",
      "full stack",
      "full-stack",
      "fullstack",
    ],
    summary: "Builds the servers, APIs and databases behind applications, and keeps them secure and reliable.",
    skills: [
      {
        id: "programming",
        name: "A server language (Python, Java, Node.js or Go)",
        weight: 3,
        aliases: [
          "python",
          "java",
          "node",
          "node.js",
          "nodejs",
          "go",
          "golang",
          "c#",
          "javascript",
          "kotlin",
          "php",
          "c++",
        ],
        resources: ["python-tutorial", "node-learn"],
      },
      {
        id: "sql",
        name: "SQL and relational databases",
        weight: 3,
        aliases: ["sql", "postgres", "postgresql", "mysql", "database", "databases", "dbms", "sqlite"],
        resources: ["postgres-tutorial"],
      },
      {
        id: "apis",
        name: "REST APIs and HTTP",
        weight: 3,
        aliases: ["api", "apis", "rest", "http", "express", "django", "flask", "fastapi", "spring", "spring boot"],
        resources: ["mdn-http"],
      },
      {
        id: "security",
        name: "Application security basics",
        weight: 2,
        aliases: ["security", "owasp", "auth", "authentication", "jwt", "oauth"],
        resources: ["owasp"],
      },
      {
        id: "testing",
        name: "Automated testing",
        weight: 2,
        aliases: ["testing", "unit testing", "pytest", "junit", "jest"],
        resources: ["pytest"],
      },
      {
        id: "git",
        name: "Git and GitHub",
        weight: 2,
        aliases: ["git", "github", "gitlab", "version control"],
        resources: ["git-book"],
      },
      {
        id: "docker",
        name: "Containers and deployment",
        weight: 1,
        aliases: ["docker", "containers", "kubernetes", "k8s", "aws", "cloud", "ci/cd"],
        resources: ["docker"],
      },
      {
        id: "linux",
        name: "Linux and the command line",
        weight: 1,
        aliases: ["linux", "bash", "shell", "unix", "command line"],
        resources: ["ubuntu-cli"],
      },
    ],
    questions: [
      {
        id: "be-sql-group",
        skill: "sql",
        prompt: "Which query returns the number of orders for each customer?",
        options: [
          "SELECT customer_id, COUNT(*) FROM orders GROUP BY customer_id",
          "SELECT COUNT(customer_id) FROM orders",
          "SELECT * FROM orders ORDER BY customer_id",
          "SELECT DISTINCT customer_id FROM orders",
        ],
        answer: 0,
        explanation: "GROUP BY makes one group per customer and COUNT(*) counts the rows in each group.",
      },
      {
        id: "be-rest-create",
        skill: "apis",
        prompt: "A client creates a new resource through a REST API. Which method and success status are conventional?",
        options: ["GET with 200 OK", "POST with 201 Created", "DELETE with 204 No Content", "PUT with 404 Not Found"],
        answer: 1,
        explanation: "POST creates a resource and 201 Created tells the client it was created.",
      },
      {
        id: "be-passwords",
        skill: "security",
        prompt: "How should an application store user passwords?",
        options: [
          "As plain text on an encrypted disk",
          "With reversible encryption",
          "Hashed with a slow, salted algorithm such as bcrypt or Argon2",
          "Base64 encoded",
        ],
        answer: 2,
        explanation: "Slow salted hashes cannot be reversed and make large-scale guessing expensive.",
      },
      {
        id: "be-dockerfile",
        skill: "docker",
        prompt: "What does a Dockerfile describe?",
        options: [
          "The steps to build a container image",
          "The database schema",
          "Test results from CI",
          "The size of a Kubernetes cluster",
        ],
        answer: 0,
        explanation: "A Dockerfile lists the base image, files and commands used to build an image.",
      },
    ],
    projects: [
      {
        title: "Command-line expense tracker",
        description: "A small program that stores expenses in SQLite and prints monthly summaries.",
        skills: ["programming", "sql"],
        level: "Beginner",
      },
      {
        title: "Notes API with authentication",
        description: "A REST API with sign-up, hashed passwords, PostgreSQL storage and clear error responses.",
        skills: ["programming", "apis", "sql", "security"],
        level: "Intermediate",
      },
      {
        title: "Containerise and test the API",
        description: "Add a Dockerfile, automated tests and a GitHub Actions workflow that runs them on every push.",
        skills: ["docker", "testing", "git", "linux"],
        level: "Intermediate",
      },
    ],
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    aliases: [
      "data analyst",
      "business analyst",
      "analytics",
      "bi analyst",
      "business intelligence",
      "mis analyst",
      "data analytics",
    ],
    summary: "Turns data into answers for business questions using SQL, spreadsheets, statistics and clear charts.",
    skills: [
      {
        id: "sql",
        name: "SQL",
        weight: 3,
        aliases: ["sql", "mysql", "postgres", "postgresql", "database", "bigquery"],
        resources: ["postgres-tutorial"],
      },
      {
        id: "excel",
        name: "Spreadsheets (Excel or Google Sheets)",
        weight: 3,
        aliases: ["excel", "ms excel", "spreadsheet", "spreadsheets", "google sheets", "pivot tables", "vlookup"],
        resources: ["excel-help"],
      },
      {
        id: "statistics",
        name: "Statistics",
        weight: 3,
        aliases: ["statistics", "stats", "probability", "hypothesis testing"],
        resources: ["khan-stats"],
      },
      {
        id: "visualisation",
        name: "Data visualisation and dashboards",
        weight: 2,
        aliases: [
          "tableau",
          "power bi",
          "powerbi",
          "visualization",
          "visualisation",
          "data visualization",
          "dashboards",
          "looker",
        ],
        resources: ["power-bi"],
      },
      {
        id: "python",
        name: "Python or R for analysis",
        weight: 2,
        aliases: ["python", "pandas", "r", "numpy", "jupyter"],
        resources: ["pandas", "kaggle-learn"],
      },
      {
        id: "cleaning",
        name: "Data cleaning",
        weight: 2,
        aliases: ["data cleaning", "cleaning", "data wrangling", "wrangling", "etl"],
        resources: ["kaggle-learn"],
      },
      {
        id: "communication",
        name: "Presenting insights",
        weight: 2,
        aliases: ["communication", "presentation", "storytelling", "public speaking", "reporting"],
        resources: ["data-gov-in"],
      },
    ],
    questions: [
      {
        id: "da-median",
        skill: "statistics",
        prompt: "A salary dataset has a few very large outliers. Which summary best describes a typical salary?",
        options: ["Mean", "Median", "Maximum", "Sum"],
        answer: 1,
        explanation: "The median is the middle value, so a few extreme salaries do not pull it up.",
      },
      {
        id: "da-having",
        skill: "sql",
        prompt: "Which SQL clause filters groups after aggregation, such as cities with more than 100 customers?",
        options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"],
        answer: 1,
        explanation: "WHERE filters rows before grouping; HAVING filters the grouped results.",
      },
      {
        id: "da-line",
        skill: "visualisation",
        prompt: "Which chart best shows monthly revenue over two years?",
        options: ["Pie chart", "Line chart", "Word cloud", "3D pie chart"],
        answer: 1,
        explanation: "Line charts show change over time clearly.",
      },
      {
        id: "da-dates",
        skill: "cleaning",
        prompt: "A date column mixes '05/11/2026' and '2026-11-05'. What should you do first?",
        options: [
          "Delete the column",
          "Parse everything into one date type and check which values are day-first",
          "Sort the column alphabetically",
          "Leave it as text",
        ],
        answer: 1,
        explanation: "Dates must share one type before you can sort, group or compare them, and '05/11' is ambiguous.",
      },
    ],
    projects: [
      {
        title: "Household budget model",
        description: "A spreadsheet with categories, pivot tables and a month-by-month summary.",
        skills: ["excel", "statistics"],
        level: "Beginner",
      },
      {
        title: "Clean a messy public dataset",
        description: "Use Python to clean a dataset from data.gov.in and document every change in a notebook.",
        skills: ["python", "cleaning", "statistics"],
        level: "Intermediate",
      },
      {
        title: "Insight dashboard and write-up",
        description:
          "Answer one clear question with SQL, build a dashboard and present three findings in plain language.",
        skills: ["sql", "visualisation", "communication"],
        level: "Intermediate",
      },
    ],
  },
  {
    id: "data-scientist",
    title: "Data Scientist / ML Engineer",
    aliases: [
      "data scientist",
      "data science",
      "machine learning",
      "ml engineer",
      "ai engineer",
      "ai/ml",
      "ai ml",
      "deep learning engineer",
    ],
    summary: "Builds and evaluates statistical and machine-learning models that make predictions from data.",
    skills: [
      {
        id: "python",
        name: "Python and pandas",
        weight: 3,
        aliases: ["python", "pandas", "numpy", "jupyter"],
        resources: ["python-tutorial", "pandas"],
      },
      {
        id: "statistics",
        name: "Statistics and evaluation",
        weight: 3,
        aliases: ["statistics", "stats", "probability", "hypothesis testing"],
        resources: ["khan-stats"],
      },
      {
        id: "ml",
        name: "Machine learning",
        weight: 3,
        aliases: ["machine learning", "ml", "scikit-learn", "sklearn", "regression", "classification", "xgboost"],
        resources: ["sklearn", "google-mlcc"],
      },
      {
        id: "math",
        name: "Linear algebra and calculus",
        weight: 2,
        aliases: ["linear algebra", "calculus", "mathematics", "maths", "math"],
        resources: ["khan-linear-algebra", "nptel"],
      },
      {
        id: "sql",
        name: "SQL",
        weight: 2,
        aliases: ["sql", "mysql", "postgres", "postgresql", "database"],
        resources: ["postgres-tutorial"],
      },
      {
        id: "deep-learning",
        name: "Deep learning",
        weight: 1,
        aliases: ["deep learning", "pytorch", "tensorflow", "keras", "neural networks", "nlp", "computer vision"],
        resources: ["pytorch"],
      },
      {
        id: "communication",
        name: "Explaining results",
        weight: 1,
        aliases: ["communication", "presentation", "storytelling"],
        resources: ["kaggle-learn"],
      },
      {
        id: "git",
        name: "Git and GitHub",
        weight: 1,
        aliases: ["git", "github", "version control"],
        resources: ["git-book"],
      },
    ],
    questions: [
      {
        id: "ds-overfit",
        skill: "ml",
        prompt: "A model scores 99% accuracy on training data but 70% on test data. What is the most likely problem?",
        options: ["Underfitting", "Overfitting", "The test set is too large", "Nothing; this is expected"],
        answer: 1,
        explanation: "A large gap between training and test scores means the model memorised the training data.",
      },
      {
        id: "ds-imbalance",
        skill: "statistics",
        prompt: "Only 1% of transactions are fraud. Why is accuracy a poor metric here?",
        options: [
          "Accuracy cannot be computed for fraud",
          "A model that always predicts 'not fraud' scores 99%, so precision and recall are more useful",
          "Accuracy is only for regression",
          "Accuracy is always too low",
        ],
        answer: 1,
        explanation: "With rare classes, accuracy hides whether the model finds the cases you care about.",
      },
      {
        id: "ds-groupby",
        skill: "python",
        prompt: "In pandas, what does df.groupby('city')['salary'].median() return?",
        options: [
          "The median salary for each city",
          "One median for the whole table",
          "The table sorted by city",
          "The number of rows per city",
        ],
        answer: 0,
        explanation: "groupby splits rows by city and median() is computed within each group.",
      },
      {
        id: "ds-scaling",
        skill: "math",
        prompt: "Why scale features before using k-nearest neighbours?",
        options: [
          "It is distance-based, so features with large ranges would dominate",
          "It makes the dataset smaller",
          "Every model requires it",
          "It removes outliers",
        ],
        answer: 0,
        explanation:
          "k-NN compares distances, so a feature measured in lakhs would outweigh one measured in single digits.",
      },
    ],
    projects: [
      {
        title: "End-to-end classifier",
        description: "Train and evaluate a model on a public dataset with a proper train/test split and a baseline.",
        skills: ["python", "ml", "statistics"],
        level: "Intermediate",
      },
      {
        title: "Explain a model to a non-technical reader",
        description: "Write a short report on what drives your model's predictions and where it fails.",
        skills: ["communication", "statistics"],
        level: "Beginner",
      },
      {
        title: "Feature pipeline from a database",
        description: "Extract features with SQL, version your notebook in Git and compare two models.",
        skills: ["sql", "python", "git", "math"],
        level: "Intermediate",
      },
    ],
  },
  {
    id: "ux-designer",
    title: "UX/UI Designer",
    aliases: [
      "ux",
      "ui/ux",
      "ui ux",
      "ux/ui",
      "product designer",
      "ui designer",
      "interaction designer",
      "user researcher",
      "ux researcher",
      "designer",
    ],
    summary: "Researches what people need and designs interfaces that are clear, usable and accessible.",
    skills: [
      {
        id: "research",
        name: "User research and usability testing",
        weight: 3,
        aliases: ["research", "user research", "interviews", "usability testing", "surveys"],
        resources: ["nngroup"],
      },
      {
        id: "interaction",
        name: "Wireframing, prototyping and user flows",
        weight: 3,
        aliases: [
          "wireframing",
          "wireframes",
          "prototyping",
          "prototype",
          "user flows",
          "interaction design",
          "ux",
          "information architecture",
        ],
        resources: ["nngroup", "laws-of-ux"],
      },
      {
        id: "visual",
        name: "Visual design and typography",
        weight: 2,
        aliases: ["ui", "ui design", "visual design", "typography", "colour", "color", "layout"],
        resources: ["material"],
      },
      {
        id: "figma",
        name: "Figma",
        weight: 2,
        aliases: ["figma", "sketch", "adobe xd", "xd"],
        resources: ["figma-help"],
      },
      {
        id: "accessibility",
        name: "Accessible design",
        weight: 2,
        aliases: ["accessibility", "a11y", "wcag", "inclusive design"],
        resources: ["wai"],
      },
      {
        id: "communication",
        name: "Presenting and case studies",
        weight: 2,
        aliases: ["communication", "presentation", "storytelling", "collaboration", "case study"],
        resources: ["nngroup"],
      },
      {
        id: "design-systems",
        name: "Design systems",
        weight: 1,
        aliases: ["design systems", "design system", "components", "style guide"],
        resources: ["material"],
      },
    ],
    questions: [
      {
        id: "ux-dropoff",
        skill: "research",
        prompt: "You have one week to learn why users abandon checkout. What is the best first step?",
        options: [
          "Redesign the whole flow",
          "Run usability tests of the current checkout with about five users",
          "Copy a competitor's checkout",
          "Change the button colour",
        ],
        answer: 1,
        explanation: "A few usability sessions quickly show where and why people get stuck.",
      },
      {
        id: "ux-contrast",
        skill: "accessibility",
        prompt: "What is the WCAG 2 level AA minimum contrast ratio for normal body text?",
        options: ["2:1", "3:1", "4.5:1", "7:1"],
        answer: 2,
        explanation: "AA requires 4.5:1 for normal text and 3:1 for large text.",
      },
      {
        id: "ux-wireframes",
        skill: "interaction",
        prompt: "Low-fidelity wireframes are most useful for…",
        options: [
          "Choosing final colours",
          "Testing structure and flow before visual detail",
          "Writing developer specifications",
          "Marketing screenshots",
        ],
        answer: 1,
        explanation: "Simple wireframes make it cheap to test and change the structure early.",
      },
      {
        id: "ux-hierarchy",
        skill: "visual",
        prompt: "How do you create clear hierarchy on a dense dashboard?",
        options: [
          "Use several different typefaces",
          "Vary size, weight and spacing consistently",
          "Use bright colours everywhere",
          "Centre all text",
        ],
        answer: 1,
        explanation: "Consistent changes in size, weight and spacing guide the eye without visual noise.",
      },
    ],
    projects: [
      {
        title: "Redesign a public form",
        description: "Research and redesign a real application form, test it with users and record what changed.",
        skills: ["research", "interaction", "accessibility"],
        level: "Intermediate",
      },
      {
        title: "Mini design system",
        description: "Build buttons, inputs and cards in Figma with documented colour, type and spacing tokens.",
        skills: ["figma", "visual", "design-systems"],
        level: "Beginner",
      },
      {
        title: "Portfolio case study",
        description: "Write up one project from problem to outcome, showing research, iterations and decisions.",
        skills: ["communication", "research"],
        level: "Beginner",
      },
    ],
  },
  {
    id: "full-stack-developer",
    title: "Full-Stack Developer",
    aliases: [
      "full stack",
      "full-stack",
      "fullstack",
      "full stack developer",
      "full-stack developer",
      "fullstack developer",
    ],
    summary: "Builds both user interfaces and server-side systems, handling databases, APIs and deployment.",
    skills: [
      {
        id: "html-css",
        name: "HTML & CSS",
        weight: 2,
        aliases: ["html", "css", "html5", "css3", "tailwind", "sass", "bootstrap"],
        resources: ["mdn-learn", "web-dev"],
      },
      {
        id: "javascript",
        name: "JavaScript",
        weight: 3,
        aliases: ["javascript", "js", "es6", "typescript", "ts"],
        resources: ["mdn-learn", "ts-handbook"],
      },
      {
        id: "react",
        name: "Frontend framework (React, Vue or Angular)",
        weight: 2,
        aliases: ["react", "reactjs", "react.js", "next.js", "nextjs", "vue", "angular", "svelte"],
        resources: ["react-docs"],
      },
      {
        id: "backend",
        name: "Backend language (Node.js, Python, Java or Go)",
        weight: 3,
        aliases: ["node", "node.js", "nodejs", "python", "java", "go", "golang", "c#"],
        resources: ["python-tutorial", "node-learn"],
      },
      {
        id: "sql",
        name: "SQL and databases",
        weight: 3,
        aliases: ["sql", "postgres", "postgresql", "mysql", "database", "mongodb"],
        resources: ["postgres-tutorial"],
      },
      {
        id: "apis",
        name: "REST APIs and HTTP",
        weight: 2,
        aliases: ["api", "apis", "rest", "http", "express", "django", "flask"],
        resources: ["mdn-http"],
      },
      {
        id: "git",
        name: "Git and version control",
        weight: 2,
        aliases: ["git", "github", "gitlab", "version control"],
        resources: ["git-book"],
      },
      {
        id: "deployment",
        name: "Deployment and DevOps basics",
        weight: 1,
        aliases: ["docker", "aws", "cloud", "ci/cd", "vercel", "netlify"],
        resources: ["docker"],
      },
    ],
    questions: [
      {
        id: "fs-api-design",
        skill: "apis",
        prompt: "You are designing an API to fetch user posts. What HTTP method and path should you use?",
        options: ["GET /users/{id}/posts", "POST /users/posts", "GET /posts", "DELETE /users/{id}"],
        answer: 0,
        explanation: "GET retrieves data and the path should clearly show the relationship: posts belonging to a user.",
      },
      {
        id: "fs-sql-join",
        skill: "sql",
        prompt: "You need to show all users and their orders, including users with no orders. Which JOIN do you use?",
        options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
        answer: 1,
        explanation: "LEFT JOIN returns all rows from the left table (users) and matching rows from the right (orders).",
      },
      {
        id: "fs-state",
        skill: "react",
        prompt: "In React, when should you lift state up to a parent component?",
        options: ["Never, keep state local", "When multiple sibling components need the same data", "Always, for all state", "Only for forms"],
        answer: 1,
        explanation: "State should be lifted when it needs to be shared by multiple components to avoid prop drilling.",
      },
      {
        id: "fs-security",
        skill: "backend",
        prompt: "A user is trying to log in. What should the server do with their password?",
        options: ["Store it in plain text", "Hash it with bcrypt/Argon2 before comparing", "Encrypt it", "Send it back in the response"],
        answer: 1,
        explanation: "Passwords should be hashed with a slow, salted algorithm so they cannot be reversed even if the database is leaked.",
      },
    ],
    projects: [
      {
        title: "Full-stack task manager",
        description: "A React frontend with a Node.js/Express backend, PostgreSQL database, and authentication.",
        skills: ["react", "backend", "sql", "apis"],
        level: "Intermediate",
      },
      {
        title: "E-commerce product catalogue",
        description: "Deployable app with product listings, search, filtering and admin panel.",
        skills: ["javascript", "sql", "deployment", "git"],
        level: "Intermediate",
      },
      {
        title: "Real-time chat application",
        description: "WebSockets-based chat with message history and user presence.",
        skills: ["backend", "apis", "javascript"],
        level: "Beginner",
      },
    ],
  },
  {
    id: "product-manager",
    title: "Product Manager",
    aliases: [
      "product manager",
      "pm",
      "product management",
      "associate product manager",
      "senior product manager",
    ],
    summary: "Defines product strategy, works with engineering and design to build features, and measures success.",
    skills: [
      {
        id: "strategy",
        name: "Product strategy and prioritisation",
        weight: 3,
        aliases: ["strategy", "roadmap", "prioritisation", "product vision", "okrs"],
        resources: [],
      },
      {
        id: "user-research",
        name: "User research and customer empathy",
        weight: 3,
        aliases: ["user research", "customer research", "interviews", "surveys", "empathy"],
        resources: ["nngroup"],
      },
      {
        id: "data",
        name: "Data analysis and metrics",
        weight: 3,
        aliases: ["data", "analytics", "metrics", "kpi", "a/b testing", "experimentation"],
        resources: ["khan-stats"],
      },
      {
        id: "communication",
        name: "Stakeholder communication",
        weight: 2,
        aliases: ["communication", "stakeholders", "presentation", "storytelling"],
        resources: [],
      },
      {
        id: "technical",
        name: "Technical literacy",
        weight: 2,
        aliases: ["technical", "engineering", "apis", "databases", "architecture"],
        resources: ["mdn-http"],
      },
      {
        id: "design",
        name: "Design collaboration",
        weight: 2,
        aliases: ["design", "ux", "ui", "prototyping", "wireframes", "figma"],
        resources: ["figma-help", "nngroup"],
      },
      {
        id: "agile",
        name: "Agile and sprint management",
        weight: 1,
        aliases: ["agile", "scrum", "sprint", "kanban", "jira"],
        resources: [],
      },
    ],
    questions: [
      {
        id: "pm-prioritisation",
        skill: "strategy",
        prompt: "Your team can only build one feature this quarter. How do you decide which one?",
        options: ["Build what the CEO wants", "Use a framework like RICE or ICE based on impact and effort", "Build the easiest one", "Build what competitors have"],
        answer: 1,
        explanation: "Prioritisation frameworks help you make objective decisions based on impact, confidence and effort.",
      },
      {
        id: "pm-metrics",
        skill: "data",
        prompt: "You launched a new feature. Which metric tells you if users actually find it valuable?",
        options: ["Number of page views", "Retention and active usage over time", "Number of bugs filed", "Development cost"],
        answer: 1,
        explanation: "Retention and active usage show whether users continue to find value in the feature after the initial launch.",
      },
      {
        id: "pm-user-research",
        skill: "user-research",
        prompt: "You need to understand why users drop off during signup. What is the best first step?",
        options: ["Redesign the entire flow immediately", "Run usability tests with 5-8 real users", "Guess based on your own experience", "Ask engineering to change the colours"],
        answer: 1,
        explanation: "Observing real users complete the task quickly reveals where and why they get stuck.",
      },
      {
        id: "pm-stakeholders",
        skill: "communication",
        prompt: "Engineering says a feature will take 3 weeks, but sales promised it in 2 weeks. What do you do?",
        options: ["Force engineering to work overtime", "Communicate the trade-offs to sales and negotiate scope or timeline", "Promise sales anyway and hope for the best", "Cancel the feature"],
        answer: 1,
        explanation: "Transparent communication about trade-offs allows stakeholders to make informed decisions.",
      },
    ],
    projects: [
      {
        title: "Product requirement document",
        description: "Write a complete PRD for a real feature, including user stories, acceptance criteria and success metrics.",
        skills: ["strategy", "communication"],
        level: "Beginner",
      },
      {
        title: "User research study",
        description: "Plan and conduct 5 user interviews, document findings and propose product changes.",
        skills: ["user-research", "communication"],
        level: "Intermediate",
      },
      {
        title: "A/B test proposal",
        description: "Design an experiment, define hypotheses, metrics and success criteria for a product change.",
        skills: ["data", "strategy"],
        level: "Intermediate",
      },
    ],
  },
  {
    id: "digital-marketer",
    title: "Digital Marketer",
    aliases: [
      "digital marketer",
      "digital marketing",
      "marketing",
      "growth marketer",
      "performance marketer",
      "seo specialist",
      "social media marketer",
    ],
    summary: "Acquires and engages customers through online channels like search, social, email and paid advertising.",
    skills: [
      {
        id: "seo",
        name: "SEO and content marketing",
        weight: 3,
        aliases: ["seo", "search engine optimization", "content", "content marketing", "keywords"],
        resources: [],
      },
      {
        id: "paid-ads",
        name: "Paid advertising (Google Ads, Meta Ads)",
        weight: 3,
        aliases: ["paid ads", "google ads", "meta ads", "facebook ads", "ppc", "sem"],
        resources: [],
      },
      {
        id: "analytics",
        name: "Marketing analytics and attribution",
        weight: 3,
        aliases: ["analytics", "google analytics", "attribution", "tracking", "metrics"],
        resources: ["khan-stats"],
      },
      {
        id: "social",
        name: "Social media marketing",
        weight: 2,
        aliases: ["social media", "instagram", "linkedin", "twitter", "social", "community"],
        resources: [],
      },
      {
        id: "email",
        name: "Email marketing",
        weight: 2,
        aliases: ["email", "email marketing", "newsletter", "automation", "mailchimp"],
        resources: [],
      },
      {
        id: "copywriting",
        name: "Copywriting and messaging",
        weight: 2,
        aliases: ["copywriting", "copy", "messaging", "landing pages", "ad copy"],
        resources: [],
      },
      {
        id: "basic-tech",
        name: "Basic HTML and tracking setup",
        weight: 1,
        aliases: ["html", "tracking", "pixels", "tags", "gtm"],
        resources: ["mdn-learn"],
      },
    ],
    questions: [
      {
        id: "dm-seo",
        skill: "seo",
        prompt: "What is the most important on-page SEO factor for ranking a page?",
        options: ["Meta keywords", "High-quality, relevant content that matches user intent", "Number of backlinks", "Page colour scheme"],
        answer: 1,
        explanation: "Search engines prioritise content that satisfies user intent and provides genuine value.",
      },
      {
        id: "dm-ads",
        skill: "paid-ads",
        prompt: "Your Facebook ad has a high click-through rate but low conversions. What should you check first?",
        options: ["Increase the budget", "The landing page experience and offer relevance", "Change the image", "Target more people"],
        answer: 1,
        explanation: "High clicks but low conversions often mean the landing page does not match the ad promise or has UX issues.",
      },
      {
        id: "dm-analytics",
        skill: "analytics",
        prompt: "You want to know which marketing channel brings the most revenue. Which metric should you track?",
        options: ["Number of visitors", "Bounce rate", "Revenue attribution by channel", "Page views"],
        answer: 2,
        explanation: "Revenue attribution shows which channels actually contribute to business outcomes, not just traffic.",
      },
      {
        id: "dm-email",
        skill: "email",
        prompt: "What is a good practice for email marketing to avoid being marked as spam?",
        options: ["Buy email lists", "Send to double opt-in subscribers and respect unsubscribe requests", "Send emails daily", "Use all caps in subject lines"],
        answer: 1,
        explanation: "Permission-based lists and honouring unsubscribes maintain deliverability and sender reputation.",
      },
    ],
    projects: [
      {
        title: "SEO audit and improvement plan",
        description: "Audit a website's SEO, identify issues and propose prioritised fixes.",
        skills: ["seo", "analytics"],
        level: "Beginner",
      },
      {
        title: "Paid ad campaign",
        description: "Set up and run a small Google or Meta Ads campaign with clear goals and measurement.",
        skills: ["paid-ads", "analytics", "copywriting"],
        level: "Intermediate",
      },
      {
        title: "Email automation workflow",
        description: "Design an email welcome sequence or nurture flow with measurable engagement.",
        skills: ["email", "copywriting", "analytics"],
        level: "Intermediate",
      },
    ],
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst",
    aliases: [
      "financial analyst",
      "finance",
      "financial analysis",
      "equity research",
      "investment analyst",
      "business analyst",
    ],
    summary: "Analyses financial data, builds models, prepares reports and supports investment or business decisions.",
    skills: [
      {
        id: "excel",
        name: "Excel and spreadsheets",
        weight: 3,
        aliases: ["excel", "spreadsheets", "google sheets", "pivot tables", "vlookup", "financial modeling"],
        resources: ["excel-help"],
      },
      {
        id: "accounting",
        name: "Accounting fundamentals",
        weight: 3,
        aliases: ["accounting", "financial statements", "balance sheet", "p&l", "cash flow"],
        resources: [],
      },
      {
        id: "financial-modeling",
        name: "Financial modeling",
        weight: 3,
        aliases: ["financial modeling", "valuation", "dcf", "npv", "irr", "models"],
        resources: [],
      },
      {
        id: "analysis",
        name: "Data analysis",
        weight: 2,
        aliases: ["data analysis", "sql", "python", "pandas", "statistics"],
        resources: ["postgres-tutorial", "pandas", "khan-stats"],
      },
      {
        id: "communication",
        name: "Communication and presentation",
        weight: 2,
        aliases: ["communication", "presentation", "reporting", "storytelling"],
        resources: [],
      },
      {
        id: "markets",
        name: "Understanding financial markets",
        weight: 2,
        aliases: ["markets", "stocks", "bonds", "derivatives", "trading"],
        resources: [],
      },
    ],
    questions: [
      {
        id: "fa-statement",
        skill: "accounting",
        prompt: "Which financial statement shows a company's financial position at a specific point in time?",
        options: ["Income statement", "Balance sheet", "Cash flow statement", "Budget"],
        answer: 1,
        explanation: "The balance sheet shows assets, liabilities and equity at a specific date, like a snapshot.",
      },
      {
        id: "fa-npv",
        skill: "financial-modeling",
        prompt: "You are evaluating two projects. Project A has NPV of ₹10 lakh, Project B has NPV of ₹8 lakh. Which should you choose?",
        options: ["Project B because it's lower risk", "Project A because higher NPV", "Neither, choose the one with shorter payback", "Choose both"],
        answer: 1,
        explanation: "NPV measures value created in absolute terms. Higher NPV generally means more value, assuming similar risk.",
      },
      {
        id: "fa-ratio",
        skill: "analysis",
        prompt: "A company's current ratio is 0.8. What does this indicate?",
        options: ["Strong liquidity", "Potential liquidity issues (current assets < current liabilities)", "High profitability", "High debt"],
        answer: 1,
        explanation: "Current ratio below 1 means current liabilities exceed current assets, which may indicate short-term liquidity pressure.",
      },
      {
        id: "fa-communication",
        skill: "communication",
        prompt: "You need to present a complex financial model to non-finance stakeholders. What is the best approach?",
        options: ["Show every formula and calculation", "Focus on key assumptions, outputs and business implications", "Skip the meeting and send the file", "Use only technical jargon"],
        answer: 1,
        explanation: "Non-finance stakeholders care about what the numbers mean for the business, not the underlying math.",
      },
    ],
    projects: [
      {
        title: "Three-statement financial model",
        description: "Build an integrated Excel model with income statement, balance sheet and cash flow.",
        skills: ["excel", "accounting", "financial-modeling"],
        level: "Intermediate",
      },
      {
        title: "Company research report",
        description: "Analyse a public company's financials and write an investment recommendation report.",
        skills: ["accounting", "analysis", "communication"],
        level: "Intermediate",
      },
      {
        title: "Budget vs actual analysis",
        description: "Create variance analysis for a business unit and explain drivers to management.",
        skills: ["excel", "analysis", "communication"],
        level: "Beginner",
      },
    ],
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    aliases: [
      "graphic designer",
      "graphic design",
      "designer",
      "visual designer",
      "brand designer",
      "print designer",
    ],
    summary: "Creates visual content for brands, marketing, products and communications across print and digital media.",
    skills: [
      {
        id: "design-principles",
        name: "Design principles and composition",
        weight: 3,
        aliases: ["composition", "layout", "typography", "colour theory", "hierarchy", "balance"],
        resources: ["material", "laws-of-ux"],
      },
      {
        id: "tools",
        name: "Design tools (Photoshop, Illustrator, Figma)",
        weight: 3,
        aliases: ["photoshop", "illustrator", "figma", "adobe", "sketch", "indesign"],
        resources: ["figma-help"],
      },
      {
        id: "branding",
        name: "Branding and identity",
        weight: 2,
        aliases: ["branding", "brand identity", "logo", "guidelines", "visual identity"],
        resources: ["material"],
      },
      {
        id: "print",
        name: "Print design and production",
        weight: 2,
        aliases: ["print", "packaging", "cmYK", "bleed", "prepress"],
        resources: [],
      },
      {
        id: "digital",
        name: "Digital design for web and social",
        weight: 2,
        aliases: ["digital", "web", "social media", "banners", "assets"],
        resources: ["web-dev"],
      },
      {
        id: "portfolio",
        name: "Portfolio presentation",
        weight: 1,
        aliases: ["portfolio", "case study", "presentation"],
        resources: [],
      },
    ],
    questions: [
      {
        id: "gd-colour",
        skill: "design-principles",
        prompt: "You want a call-to-action button to stand out on a page. What colour principle should you apply?",
        options: ["Use only grey", "Use complementary or high-contrast colours", "Use the same colour as the background", "Use as many colours as possible"],
        answer: 1,
        explanation: "Complementary colours (opposites on the colour wheel) or high contrast create visual hierarchy and draw attention.",
      },
      {
        id: "gd-typography",
        skill: "design-principles",
        prompt: "What is the purpose of a font hierarchy in a design?",
        options: ["To use as many fonts as possible", "To guide the eye and show the relative importance of information", "To make the design look complicated", "To reduce file size"],
        answer: 1,
        explanation: "Hierarchy uses size, weight and spacing to show what is most important, helping users scan content efficiently.",
      },
      {
        id: "gd-feedback",
        skill: "portfolio",
        prompt: "A client says your design is 'not modern enough'. What is the best response?",
        options: ["Ignore them and keep the design", "Ask specific questions to understand what they mean by 'modern'", "Immediately change everything to minimal black and white", "Get defensive and explain your choices"],
        answer: 1,
        explanation: "Clarifying feedback with specific questions helps you understand the real issue and make targeted improvements.",
      },
      {
        id: "gd-print",
        skill: "print",
        prompt: "You are preparing a file for print. What is critical to check?",
        options: ["Screen resolution (72 DPI)", "CMYK colour mode, bleed and crop marks", "RGB colour mode", "File size under 1MB"],
        answer: 1,
        explanation: "Print requires CMYK colour, proper bleed (extra margin) and crop marks to ensure correct output.",
      },
    ],
    projects: [
      {
        title: "Brand identity system",
        description: "Create a logo, colour palette, typography and brand guidelines for a fictional company.",
        skills: ["branding", "design-principles", "tools"],
        level: "Intermediate",
      },
      {
        title: "Marketing campaign visuals",
        description: "Design a series of social media graphics and a landing page hero for a product launch.",
        skills: ["digital", "design-principles", "tools"],
        level: "Beginner",
      },
      {
        title: "Print brochure",
        description: "Design a multi-page brochure with proper print specifications, typography and imagery.",
        skills: ["print", "design-principles", "tools"],
        level: "Intermediate",
      },
    ],
  },
  {
    id: "hr-professional",
    title: "HR Professional",
    aliases: [
      "hr",
      "human resources",
      "hr professional",
      "hr manager",
      "recruiter",
      "talent acquisition",
      "people operations",
    ],
    summary: "Manages employee lifecycle, recruitment, compensation, performance and organisational culture.",
    skills: [
      {
        id: "recruitment",
        name: "Recruitment and talent acquisition",
        weight: 3,
        aliases: ["recruitment", "hiring", "sourcing", "interviewing", "talent acquisition"],
        resources: [],
      },
      {
        id: "employee-relations",
        name: "Employee relations and engagement",
        weight: 3,
        aliases: ["employee relations", "engagement", "culture", "retention", "morale"],
        resources: [],
      },
      {
        id: "compensation",
        name: "Compensation and benefits",
        weight: 2,
        aliases: ["compensation", "benefits", "payroll", "salary", "rewards"],
        resources: [],
      },
      {
        id: "compliance",
        name: "HR compliance and labour laws",
        weight: 3,
        aliases: ["compliance", "labour laws", "legal", "regulations", "policy"],
        resources: [],
      },
      {
        id: "performance",
        name: "Performance management",
        weight: 2,
        aliases: ["performance", "appraisals", "feedback", "goals", "okrs"],
        resources: [],
      },
      {
        id: "communication",
        name: "Communication and conflict resolution",
        weight: 2,
        aliases: ["communication", "conflict resolution", "mediation", "difficult conversations"],
        resources: [],
      },
      {
        id: "data",
        name: "HR analytics",
        weight: 1,
        aliases: ["analytics", "metrics", "data", "reporting"],
        resources: ["khan-stats"],
      },
    ],
    questions: [
      {
        id: "hr-interview",
        skill: "recruitment",
        prompt: "A candidate asks about salary early in the interview. What is the best approach?",
        options: ["Refuse to answer and end the interview", "Share the range and explain the overall compensation package", "Give a low number to negotiate later", "Ask them to work for free first"],
        answer: 1,
        explanation: "Transparency about salary ranges builds trust and saves time for both parties if expectations don't align.",
      },
      {
        id: "hr-conflict",
        skill: "employee-relations",
        prompt: "Two team members are in conflict and affecting the team. What should you do first?",
        options: ["Fire both immediately", "Meet each separately to understand their perspectives, then mediate", "Ignore it and hope it resolves", "Take sides based on who you like more"],
        answer: 1,
        explanation: "Understanding both sides separately first allows you to mediate fairly and address the root cause.",
      },
      {
        id: "hr-compliance",
        skill: "compliance",
        prompt: "An employee asks to work overtime consistently without pay. What is your response?",
        options: ["Allow it if they volunteer", "Explain that this violates labour laws and company policy", "Ask them to work off the clock", "Report them to management"],
        answer: 1,
        explanation: "Unpaid overtime violates labour laws in most jurisdictions and creates legal and ethical risk.",
      },
      {
        id: "hr-performance",
        skill: "performance",
        prompt: "An employee is underperforming despite clear goals. What is the next step?",
        options: ["Fire them immediately", "Have a development conversation, identify blockers and create a support plan", "Ignore it and hope they improve", "Publicly shame them"],
        answer: 1,
        explanation: "Performance issues often have root causes. A supportive development conversation addresses the real problem.",
      },
    ],
    projects: [
      {
        title: "Recruitment process improvement",
        description: "Analyse current hiring workflow, identify bottlenecks and propose improvements with metrics.",
        skills: ["recruitment", "data"],
        level: "Intermediate",
      },
      {
        title: "Employee engagement survey",
        description: "Design, run and analyse an engagement survey with actionable recommendations.",
        skills: ["employee-relations", "data", "communication"],
        level: "Beginner",
      },
      {
        title: "Performance review framework",
        description: "Create or improve a performance review process with clear criteria and feedback mechanisms.",
        skills: ["performance", "communication"],
        level: "Intermediate",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Compose career tracks from taxonomy + assessment profiles          */
/* ------------------------------------------------------------------ */

const seedById = new Map(seedTracks.map((t) => [t.id, t]));

const seedProfiles: Record<string, AssessmentProfile> = Object.fromEntries(
  [
    ["ux-ui-design", "ux-designer"],
    ["visual-brand-design", "graphic-designer"],
    ["data-analytics", "data-analyst"],
    ["machine-learning", "data-scientist"],
    ["product-management", "product-manager"],
    ["digital-performance", "digital-marketer"],
    ["financial-analysis", "financial-analyst"],
    ["frontend-developer", "frontend-developer"],
    ["backend-developer", "backend-developer"],
    ["full-stack-developer", "full-stack-developer"],
    ["hr-professional", "hr-professional"],
  ].flatMap(([profileKey, trackId]) => {
    const t = seedById.get(trackId);
    return t ? [[profileKey, { skills: t.skills, questions: t.questions, projects: t.projects }]] : [];
  }),
);

const profiles: Record<string, AssessmentProfile> = { ...seedProfiles, ...assessmentProfiles };

const GENERIC_PROFILE: AssessmentProfile = {
  skills: [
    { id: "communication", name: "Communication", weight: 3, aliases: ["communication", "writing", "presentation"], resources: [] },
    { id: "problem-solving", name: "Problem solving", weight: 3, aliases: ["problem solving", "analytical", "critical thinking"], resources: [] },
    { id: "domain-knowledge", name: "Domain knowledge", weight: 3, aliases: [], resources: [] },
    { id: "tools", name: "Tools and technology", weight: 2, aliases: ["tools", "software", "technology"], resources: [] },
    { id: "collaboration", name: "Collaboration", weight: 2, aliases: ["teamwork", "collaboration", "stakeholders"], resources: [] },
  ],
  questions: [],
  projects: [
    { title: "Portfolio project", level: "Beginner", skills: ["domain-knowledge", "tools"], description: "Build a small project demonstrating core skills for your field." },
    { title: "Skill development plan", level: "Intermediate", skills: ["communication", "problem-solving"], description: "Create a 30-day learning plan targeting identified gaps." },
    { title: "Capstone project", level: "Expert", skills: ["domain-knowledge", "collaboration"], description: "Complete a substantial project integrating all assessed skills." },
  ],
};

function resolveProfile(role: { profile?: string }, subId?: string, specId?: string, industryId?: string): AssessmentProfile {
  return (
    (role.profile && profiles[role.profile]) ||
    (subId && profiles[subId]) ||
    (specId && profiles[specId]) ||
    (industryId && profiles[industryId]) ||
    GENERIC_PROFILE
  );
}

export const careerTracks: CareerTrack[] = roleContexts.map(({ industry, spec, sub, role }) => {
  const profile = resolveProfile(role, sub?.id, spec.id, industry.id);
  let skills = profile.skills;
  if (role.skillIds?.length) {
    const wanted = new Set(role.skillIds);
    skills = skills.filter((sk) => wanted.has(sk.id));
  }
  if (role.extraSkills?.length) {
    const have = new Set(skills.map((sk) => sk.id));
    skills = [...skills, ...role.extraSkills.filter((sk) => !have.has(sk.id))];
  }
  return {
    id: role.id,
    title: role.title,
    aliases: [...(role.aliases ?? []), role.title.toLowerCase()],
    summary: role.summary,
    industryId: industry.id,
    industryTitle: industry.title,
    specializationId: spec.id,
    specializationTitle: spec.title,
    skills,
    questions: profile.questions,
    projects: profile.projects,
  };
});

export { careerTaxonomy, roleContexts } from "./skilllens/taxonomy";
export type { CareerTrack, ProjectIdea, ResourceDef, ScenarioQuestion, SkillDef } from "./skilllens/types";

export function getTrack(id: string): CareerTrack | undefined {
  return careerTracks.find((t) => t.id === id);
}

const normalise = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Word-boundary match for word-like aliases so "ba" does not match "basket"; plain includes otherwise. */
function aliasMatches(text: string, alias: string): boolean {
  const a = normalise(alias);
  if (!a) return false;
  if (/^\w/.test(a) && /\w$/.test(a)) return new RegExp(`\\b${escapeRe(a)}\\b`).test(text);
  return text.includes(a);
}

/** Best track for free-text target role: the longest matching alias wins. */
export function matchTrack(targetRole: string): CareerTrack | undefined {
  const text = normalise(targetRole);
  let best: { track: CareerTrack; len: number } | undefined;
  for (const track of careerTracks) {
    for (const alias of [track.title.toLowerCase(), ...track.aliases]) {
      if (aliasMatches(text, alias) && (!best || alias.length > best.len)) best = { track, len: alias.length };
    }
  }
  return best?.track;
}

/** Skill ids in the track that the user already listed, matched by name or alias. */
export function matchListedSkills(track: CareerTrack, listed: string[]): string[] {
  const items = listed.map(normalise);
  return track.skills
    .filter((s) =>
      items.some((item) =>
        [s.name.toLowerCase(), ...s.aliases].some((a) => item === a || (a.length > 2 && item.includes(a))),
      ),
    )
    .map((s) => s.id);
}
