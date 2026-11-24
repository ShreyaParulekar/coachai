import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "school-teaching": prof(
    [
      s("subject-mastery", "Subject mastery", 3, ["subject knowledge", "expertise", "curriculum", "content"], ["ncert"], "You cannot teach what you do not deeply understand."),
      s("lesson-design", "Lesson design and pedagogy", 3, ["lesson planning", "pedagogy", "teaching methods", "differentiation", "objectives"], [], "Good teaching is designed, not improvised."),
      s("classroom-management", "Classroom management", 3, ["classroom management", "discipline", "engagement", "routine"], [], "A well-run classroom is the precondition for learning."),
      s("assessment-teaching", "Assessment and feedback", 2, ["assessment", "tests", "feedback", "grading", "evaluation"], [], "Assessment should measure and improve learning, not just rank it."),
      s("student-wellbeing", "Student wellbeing", 2, ["wellbeing", "counselling", "safeguarding", "empathy", "inclusion"], [], "Teachers are often the first adults to notice a struggling child."),
      s("communication-teaching", "Communication and collaboration", 1, ["communication", "parents", "colleagues", "meetings"], [], "Teaching is a team sport involving families and staff."),
    ],
    [
      q("st-diff", "lesson-design", "Half the class masters a concept instantly; a quarter is lost. What do you do?", ["Continue for the fast group", "Use checks for understanding, pair work and targeted support for the strugglers", "Give extra homework to all", "Skip the topic"], 1, "Responsive teaching adapts in real time rather than teaching to the middle."),
      q("st-assessment", "assessment-teaching", "A test shows 60% of the class failed a topic. What is the assessment's role?", ["Move on; record the marks", "Diagnose why, re-teach and reassess — assessment informs teaching", "Blame the students", "Curve the marks"], 1, "Assessment's purpose is improvement, not verdict."),
      q("st-safeguard", "student-wellbeing", "A student confides they are being harmed at home. What must you do?", ["Promise secrecy", "Follow safeguarding procedures: document, report to the designated officer immediately", "Ignore it", "Tell the whole class"], 1, "Safeguarding overrides confidentiality; immediate reporting is mandatory."),
    ],
    [
      p("Lesson plan pack", "Beginner", ["lesson-design", "subject-mastery"], "Write three detailed lesson plans with objectives, activities and assessment for your subject. Practises planning; needs the curriculum. Outcome: plans you could teach tomorrow."),
      p("Micro-teach session", "Beginner", ["classroom-management", "communication-teaching"], "Deliver and record a 15-minute micro-lesson to peers with feedback. Practises delivery; needs an audience. Outcome: a reviewed teaching video."),
      p("Assessment design", "Intermediate", ["assessment-teaching", "lesson-design"], "Design a balanced assessment for a unit: formative checks, a summative task and a marking rubric. Practises assessment design; needs a unit outline. Outcome: an assessment that measures what matters."),
      p("Differentiated resource set", "Intermediate", ["lesson-design", "subject-mastery", "classroom-management"], "Create tiered resources for one topic supporting struggling, average and advanced learners. Practises differentiation; needs a topic. Outcome: inclusive materials."),
      p("Parent-teacher conference", "Expert", ["communication-teaching", "student-wellbeing"], "Prepare for and lead a difficult parent conference about a struggling student. Practises stakeholder communication; needs a scenario. Outcome: a constructive, documented meeting."),
      p("Intervention programme", "Expert", ["student-wellbeing", "assessment-teaching", "lesson-design"], "Design and run a small-group intervention for students below grade level, with progress monitoring. Practises targeted support; needs students and consent. Outcome: measurable catch-up."),
    ],
  ),

  "higher-education": prof(
    [
      s("discipline-expertise", "Disciplinary expertise", 3, ["expertise", "research", "publications", "depth"], [], "University teaching rests on genuine scholarly depth."),
      s("teaching-methods", "Higher-ed teaching methods", 3, ["teaching", "lectures", "seminars", "supervision", "curriculum"], [], "University teaching differs from school teaching in method and expectations."),
      s("research", "Research and scholarship", 3, ["research", "publications", "grants", "methodology"], [], "Academic careers are built on research output and grants."),
      s("supervision", "Student supervision", 2, ["supervision", "mentoring", "thesis", "advising"], [], "Supervising research students is a distinct craft."),
      s("academic-writing", "Academic writing", 2, ["writing", "papers", "proposals", "reviewing"], [], "Scholarly communication is the currency of academia."),
      s("administration", "Academic administration", 1, ["administration", "committees", "accreditation", "policies"], [], "Institutions run on governance, accreditation and policy."),
    ],
    [
      q("he-research", "research", "A promising research idea conflicts with your funded project. How do you choose?", ["Pursue both equally", "Weigh feasibility, funding and strategic fit; discuss with mentors before committing", "Abandon research", "Publish both immediately"], 1, "Academic choices are portfolio decisions under real constraints."),
      q("he-supervision", "supervision", "A PhD student is stuck for months without telling you. What do you do?", ["Wait", "Schedule regular check-ins, ask diagnostic questions and adjust supervision intensity", "Replace them", "Publish without them"], 1, "Supervision means structured engagement, not waiting for crises."),
      q("he-teaching", "teaching-methods", "Students complain your lectures are 'too theoretical'. What is the best response?", ["Defend the lectures", "Add applied examples, active learning and assess whether depth is landing", "Remove theory entirely", "Blame the students"], 1, "University teaching balances rigour with engagement; feedback guides adjustment."),
    ],
    [
      p("Seminar design", "Beginner", ["teaching-methods", "discipline-expertise"], "Design and deliver a 50-minute seminar on your research area with discussion questions. Practises university teaching; needs a topic. Outcome: a seminar students engaged with."),
      p("Paper critique", "Beginner", ["academic-writing", "research"], "Write a structured critique of a published paper: methods, claims, limitations. Practises scholarly reading; needs a paper. Outcome: a critique a journal club would use."),
      p("Grant proposal draft", "Intermediate", ["research", "academic-writing"], "Write a one-page research proposal with aims, methods, timeline and budget justification. Practises grant writing; needs a real idea. Outcome: a fundable proposal draft."),
      p("Curriculum mapping", "Intermediate", ["teaching-methods", "administration"], "Map a course's learning outcomes to assessments and identify gaps. Practises curriculum design; needs a syllabus. Outcome: an aligned curriculum map."),
      p("Supervision framework", "Expert", ["supervision", "research"], "Design a supervision framework for a research student: milestones, feedback cadence, escalation. Practises academic leadership; needs a student. Outcome: a working supervision plan."),
      p("Publication pipeline", "Expert", ["research", "academic-writing"], "Take a research project from data to submission: analysis, writing, revision, response to review. Practises scholarly publishing; needs a project. Outcome: a submitted paper."),
    ],
  ),

  "education-technology": prof(
    [
      s("learning-design", "Learning design", 3, ["instructional design", "learning objectives", "addie", "curriculum", "pedagogy"], [], "Effective learning experiences are designed backwards from outcomes."),
      s("authoring-tools", "Authoring tools", 3, ["articulate", "rise", "storyline", "captivate", "h5p", "authoring"], [], "EdTech craft means fluency in authoring platforms."),
      s("lms", "LMS platforms", 2, ["lms", "moodle", "canvas", "blackboard", "schoology"], [], "Courses live inside learning management systems."),
      s("assessment-design-edtech", "Assessment design", 2, ["assessment", "quizzes", "rubrics", "evaluations", "analytics"], [], "Assessment in digital learning must measure real learning."),
      s("project-management-edtech", "Project management", 2, ["project management", "deadlines", "stakeholders", "smartsheet", "jira"], [], "EdTech projects involve clients, SMEs and tight timelines."),
      s("data-analytics-edtech", "Learning analytics", 1, ["learning analytics", "data", "dashboards", "completion rates"], [], "Data reveals whether learning design actually works."),
    ],
    [
      q("et-objective", "learning-design", "A client asks for 'a course on communication'. What do you do first?", ["Start building slides", "Clarify the performance outcome: what should learners be able to DO?", "Copy a template", "Ask for the budget only"], 1, "Learning design starts with observable performance objectives, not topics."),
      q("et-engagement", "assessment-design-edtech", "Learners click through a course rapidly with no retention. What is the design flaw?", ["Too much content", "Passive, low-interaction design; add retrieval practice and spaced checks", "The LMS is slow", "Learners are lazy"], 1, "Retention requires active processing; click-through content teaches nothing."),
      q("et-scope", "project-management-edtech", "A stakeholder adds 'just one more module' mid-project. What is correct?", ["Say yes", "Assess impact on timeline/budget and negotiate scope explicitly", "Refuse angrily", "Work free overtime"], 1, "Scope changes are manageable when their cost is made visible."),
    ],
    [
      p("Microlearning module", "Beginner", ["authoring-tools", "learning-design"], "Build a 5-minute interactive micro-module on a skill using Storyline or Rise. Practises authoring; needs an authoring tool. Outcome: a published module."),
      p("Needs analysis", "Beginner", ["learning-design", "project-management-edtech"], "Conduct a training needs analysis for a client request and write a proposal. Practises analysis; needs stakeholder access. Outcome: a scoped learning solution."),
      p("Assessment item bank", "Intermediate", ["assessment-design-edtech", "learning-design"], "Write 20 assessment items aligned to objectives with a rubric. Practises assessment craft; needs objectives. Outcome: a usable item bank."),
      p("LMS course build", "Intermediate", ["lms", "authoring-tools", "learning-design"], "Build and publish a complete course in an LMS: structure, content, assessments, tracking. Practises platform delivery; needs an LMS account. Outcome: a live course."),
      p("Scenario-based course", "Expert", ["learning-design", "authoring-tools", "assessment-design-edtech"], "Design a branching scenario course for a complex skill with realistic decisions. Practises advanced design; needs SME input. Outcome: an immersive course."),
      p("Learning analytics review", "Expert", ["data-analytics-edtech", "learning-design", "assessment-design-edtech"], "Analyse course completion and assessment data; redesign weak modules. Practises evidence-based design; needs course data. Outcome: measurably improved learning."),
    ],
  ),
};
