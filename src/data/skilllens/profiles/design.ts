import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "creative-research-education": prof(
    [
      s("research-methods", "Design research methods", 3, ["design research", "ethnography", "interviews", "fieldwork"], ["nngroup"], "Design research and education both depend on rigorous study of people and practice."),
      s("critical-thinking", "Critical and theoretical thinking", 3, ["critical thinking", "theory", "analysis", "argument"], [], "Teaching and research require evaluating evidence and building arguments."),
      s("writing", "Academic and professional writing", 3, ["writing", "essays", "publications", "documentation"], ["khan-academy"], "Research outputs and teaching materials are only as strong as their writing."),
      s("visual-literacy", "Visual and design literacy", 2, ["visual literacy", "design history", "aesthetics", "critique"], ["nngroup"], "Evaluating design work requires fluent reading of visual decisions."),
      s("communication", "Teaching and presentation", 2, ["teaching", "presentation", "public speaking", "workshops"], [], "Explaining complex ideas clearly is the core of both roles."),
      s("project-management", "Project and curriculum planning", 1, ["planning", "curriculum", "scheduling", "workshops"], [], "Long-term programmes need structured planning to succeed."),
    ],
    [
      q("cr-critique", "critical-thinking", "A student claims a design 'looks modern'. What is the strongest response?", ["Agree, modern is subjective", "Ask what specific qualities they mean and evaluate against criteria", "Reject the claim outright", "Change the subject"], 1, "Strong critique asks for criteria and evidence rather than accepting vague judgements."),
      q("cr-research", "research-methods", "You want to know whether users understand a new icon. What is the best first step?", ["Ask the design team what they think", "Run a short moderated test with real users", "Check competitor icons only", "Ship it and see"], 1, "Direct observation of users beats internal opinion for usability questions."),
      q("cr-writing", "writing", "A research paper draft buries its main finding in paragraph six. What should you do?", ["Leave it; reviewers will find it", "Move the finding to the abstract and introduction", "Add more jargon to impress", "Delete the finding"], 1, "Leading with the contribution makes research usable and citable."),
    ],
    [
      p("Design critique write-up", "Beginner", ["critical-thinking", "visual-literacy"], "Write a 500-word critique of a real product interface using explicit criteria: hierarchy, clarity, accessibility. Practise critical evaluation and structured writing; needs only a screenshot and a rubric. Outcome: a critique a design lead would take seriously."),
      p("User interview summary", "Beginner", ["research-methods", "writing", "communication"], "Interview three people about a daily task and write a one-page findings summary. Practises interview technique, note synthesis and plain-language reporting; needs a notebook and consent. Outcome: findings a team could act on."),
      p("Case-study lesson plan", "Intermediate", ["research-methods", "writing", "project-management", "communication"], "Design a 60-minute lesson teaching one design concept with a hands-on exercise. Practises curriculum design, facilitation planning and assessment; needs a whiteboard and sample artefacts. Outcome: a lesson you could actually teach."),
      p("Mini research paper", "Intermediate", ["research-methods", "writing", "critical-thinking"], "Run a small study (survey or interviews) on a design question and write a 2,000-word paper. Practises research design, ethics, analysis and academic writing; needs survey tools and a reference list. Outcome: a paper structured like a conference submission."),
      p("Conference talk proposal", "Expert", ["research-methods", "critical-thinking", "communication", "writing"], "Propose and deliver a 20-minute talk on a design research finding to a real audience. Practises argument construction, storytelling and public speaking; needs slides and rehearsal. Outcome: a recorded talk with peer feedback."),
      p("Open educational resource", "Expert", ["writing", "project-management", "communication", "visual-literacy"], "Create a free teaching resource (worksheet pack or video series) on a design topic with assessment guidance. Practises instructional design at scale; needs video or document tools. Outcome: a published resource others use."),
    ],
  ),
};
