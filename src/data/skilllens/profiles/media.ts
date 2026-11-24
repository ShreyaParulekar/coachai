import type { AssessmentProfile } from "../types";
import { p, prof, q, s } from "./helpers";

export const profiles: Record<string, AssessmentProfile> = {
  "film-video": prof(
    [
      s("storytelling", "Storytelling and narrative", 3, ["storytelling", "narrative", "script", "structure", "screenplay"], [], "Every frame serves a story; weak narrative sinks strong craft."),
      s("camera-visual", "Camera and visual language", 3, ["camera", "cinematography", "framing", "lighting", "shot composition"], [], "Visual choices carry meaning; the camera is a storytelling tool."),
      s("editing", "Editing and post-production", 3, ["editing", "post production", "premiere", "davinci", "final cut", "color grading"], [], "Editing is where footage becomes a film."),
      s("sound", "Sound and music", 2, ["sound", "audio", "music", "mixing", "sound design"], [], "Sound shapes emotion as much as image."),
      s("production", "Production management", 2, ["production", "scheduling", "budget", "crew", "logistics"], [], "Films are logistics problems with creative goals."),
      s("collaboration", "Collaboration and direction", 2, ["direction", "collaboration", "leadership", "communication"], [], "Film is the most collaborative art form; direction is coordination."),
    ],
    [
      q("fv-cut", "editing", "A scene has 40 shots and runs six minutes. What is the editor's primary job?", ["Keep all shots", "Choose the minimum shots that tell the story clearly with rhythm", "Add more slow motion", "Colour grade first"], 1, "Editing is subtraction: every shot must earn its place."),
      q("fv-story", "storytelling", "A test audience is bored in the middle act. What is the likely issue?", ["The camera is bad", "The middle lacks conflict or escalation — a structural problem", "The actors need new shoes", "The projector is dim"], 1, "Middle-act sag is a story problem, not a craft problem."),
      q("fv-sound", "sound", "Dialogue is inaudible under music in the mix. What do you adjust?", ["Turn everything louder", "Balance dialogue level and duck music under speech", "Remove the music entirely", "Change the projector"], 1, "Dialogue clarity is non-negotiable; music supports, never masks."),
    ],
    [
      p("One-minute short film", "Beginner", ["storytelling", "camera-visual", "editing"], "Write, shoot and edit a one-minute film with a clear beginning-middle-end. Practises the full pipeline; needs a camera phone. Outcome: a finished short."),
      p("Scene exercise", "Beginner", ["camera-visual", "editing", "storytelling"], "Shoot the same scene three ways (wide/close, different lighting) and cut each version. Practises visual grammar; needs one location. Outcome: three edited versions compared."),
      p("Documentary interview", "Intermediate", ["storytelling", "production", "sound", "editing"], "Shoot and edit a 5-minute documentary segment from a real interview. Practises documentary craft; needs a subject and release. Outcome: a broadcastable segment."),
      p("Music video concept", "Intermediate", ["storytelling", "camera-visual", "editing", "sound"], "Concept and produce a music video for an independent artist within a real budget. Practises pre-production and execution; needs permissions. Outcome: a released video."),
      p("Short film festival entry", "Expert", ["storytelling", "production", "editing", "collaboration"], "Produce a 10-15 minute short film from script to festival submission. Practises full production; needs crew and budget. Outcome: a festival-ready film."),
      p("Commercial spot", "Expert", ["production", "camera-visual", "storytelling", "sound"], "Produce a 30-second commercial for a real or fictional brand with client approval cycles. Practises commercial craft; needs a brief. Outcome: a delivered spot."),
    ],
  ),

  "animation-vfx": prof(
    [
      s("animation-principles", "Animation principles", 3, ["animation", "12 principles", "timing", "spacing", "anticipation"], [], "Good animation is physics plus intention; principles make it believable."),
      s("3d-software", "3D software (Blender, Maya or Cinema 4D)", 3, ["blender", "maya", "cinema 4d", "3d", "modeling", "rigging"], [], "The toolchain matters less than mastery of one package."),
      s("vfx-compositing", "VFX and compositing", 3, ["vfx", "compositing", "nuke", "after effects", "matchmove", "roto"], [], "VFX integrates digital elements seamlessly; compositing is the final craft."),
      s("storyboard", "Storyboarding and layout", 2, ["storyboard", "layout", "previs", "shot design"], [], "Visualising shots before production saves enormous cost."),
      s("pipeline", "Pipeline and technical direction", 2, ["pipeline", "technical director", "rendering", "usd", "scripting"], [], "Modern productions run on pipelines; TDs keep them flowing."),
      s("collaboration-vfx", "Review and collaboration", 1, ["review", "feedback", "client", "notes"], [], "VFX is iteration under deadline; structured review keeps it sane."),
    ],
    [
      q("an-weight", "animation-principles", "A ball falls and stops instantly on landing. What principle is missing?", ["Colour", "Squash and stretch plus follow-through", "More frames per second", "A bigger ball"], 1, "Impact needs deformation and settling motion to feel physical."),
      q("vfx-match", "vfx-compositing", "A CG object looks pasted on — lighting doesn't match. What is wrong?", ["The render is too pretty", "Light direction, colour temperature and shadows weren't matched to the plate", "The camera moved", "The file format is wrong"], 1, "Seamless composites match light, shadow and grain to the live-action plate."),
      q("an-pipeline", "pipeline", "Renders keep failing with memory errors on complex scenes. What helps first?", ["Render everything at once", "Optimise scene geometry, use proxies and render in layers/passes", "Give up on 3D", "Buy a new monitor"], 1, "Memory failures are solved by reducing scene complexity and splitting renders."),
    ],
    [
      p("Bouncing ball animation", "Beginner", ["animation-principles", "3d-software"], "Animate a bouncing ball with squash, stretch, anticipation and follow-through in Blender or After Effects. Practises the 12 principles; needs one software package. Outcome: a 5-second polished loop."),
      p("2D character walk cycle", "Beginner", ["animation-principles", "storyboard"], "Storyboard and animate a simple character walk cycle with key poses. Practises timing and pose-to-pose workflow; needs a drawing tablet or software. Outcome: a clean cycle."),
      p("Product spin turntable", "Intermediate", ["3d-software", "vfx-compositing"], "Model a product, light it and render a 360-degree turntable with studio reflections. Practises modelling, lighting and rendering; needs Blender/Maya. Outcome: a client-ready turntable."),
      p("Compositing exercise", "Intermediate", ["vfx-compositing", "pipeline"], "Composite a CG element into live-action footage matching camera move, light and grain. Practises matchmove and integration; needs Nuke or After Effects and footage. Outcome: a seamless shot."),
      p("Short animated film", "Expert", ["animation-principles", "storyboard", "3d-software", "collaboration-vfx"], "Produce a 60-second animated short through the full pipeline: script, boards, assets, animation, render. Practises end-to-end production; needs a team or months of solo work. Outcome: a festival-submittable film."),
      p("VFX shot for a project", "Expert", ["vfx-compositing", "pipeline", "collaboration-vfx"], "Deliver a hero VFX shot for a real or student project: breakdown, roto/track, comp, review cycles. Practises shot delivery; needs a brief and plates. Outcome: an approved final shot."),
    ],
  ),

  "media-journalism": prof(
    [
      s("reporting", "Reporting and newsgathering", 3, ["reporting", "interviews", "sources", "fact checking", "news"], [], "Journalism is verification: get it right, get it sourced, get it timely."),
      s("writing-journalism", "News writing and editing", 3, ["writing", "editing", "headlines", "news style", "copy editing"], [], "Clear, accurate, deadline-driven writing is the craft."),
      s("digital-media", "Digital and social media", 2, ["digital media", "social media", "seo", "multimedia", "podcast"], [], "Modern audiences meet news on screens and feeds."),
      s("ethics-media", "Ethics and law", 2, ["ethics", "defamation", "privacy", "copyright", "media law"], [], "Journalists operate under legal and ethical constraints that protect the public."),
      s("research-media", "Research and FOI", 2, ["research", "foi", "documents", "investigation", "data"], [], "Deep reporting is built on documents and persistence."),
      s("multimedia", "Audio and video production", 1, ["audio", "video", "editing", "broadcast"], [], "Multimedia skills widen the stories you can tell."),
    ],
    [
      q("mj-source", "reporting", "A source offers explosive information but refuses to be named. What do you do?", ["Publish immediately", "Verify independently, weigh public interest, and be transparent about sourcing limits", "Ignore it", "Name them anyway"], 1, "Verification and public-interest reasoning come before publication."),
      q("mj-deadline", "writing-journalism", "A story is due in an hour and a key fact is unconfirmed. What is right?", ["Publish with the fact anyway", "Hold or clearly mark the story as developing; accuracy beats speed", "Make up a detail", "Delete the story"], 1, "A wrong fact damages trust permanently; honest 'developing' labels preserve it."),
      q("mj-ethics", "ethics-media", "Publishing a photo of a tragedy victim would clearly distress the family but inform the public. What guides you?", ["Always publish", "Weigh news value against harm; seek consent or use alternatives where possible", "Never publish anything sad", "Let advertisers decide"], 1, "Ethical journalism balances public interest against harm to individuals."),
    ],
    [
      p("News package", "Beginner", ["reporting", "writing-journalism"], "Report, write and edit a 600-word news story on a local issue with two sources. Practises reporting fundamentals; needs interviews. Outcome: a publishable piece."),
      p("Fact-check exercise", "Beginner", ["reporting", "research-media"], "Verify a viral claim using primary sources and write a short fact-check. Practises verification; needs internet access. Outcome: a sourced verdict."),
      p("Podcast segment", "Intermediate", ["digital-media", "multimedia", "writing-journalism"], "Produce a 10-minute podcast segment: research, script, record and edit. Practises audio journalism; needs a mic and editor. Outcome: a finished episode."),
      p("Data story", "Intermediate", ["research-media", "digital-media", "writing-journalism"], "Analyse a public dataset and write a data-driven story with charts. Practises data journalism; needs a dataset. Outcome: an interactive or illustrated story."),
      p("Investigative project", "Expert", ["research-media", "ethics-media", "reporting"], "Investigate a public issue using documents and sources over weeks; publish findings. Practises investigative journalism; needs persistence and legal care. Outcome: a published investigation."),
      p("Newsletter operation", "Expert", ["digital-media", "writing-journalism", "research-media"], "Launch and run a niche newsletter: beat, cadence, audience growth and sponsorship basics. Practises independent media; needs a platform. Outcome: a growing publication."),
    ],
  ),
};
