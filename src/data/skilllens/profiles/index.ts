import type { AssessmentProfile } from "../types";
import { profiles as aiData } from "./ai-data";
import { profiles as business } from "./business";
import { profiles as design } from "./design";
import { profiles as education } from "./education";
import { profiles as finance } from "./finance";
import { profiles as frontier } from "./frontier";
import { profiles as healthcare } from "./healthcare";
import { profiles as it } from "./it";
import { profiles as lawScience } from "./law-science";
import { profiles as marketing } from "./marketing";
import { profiles as media } from "./media";
import { profiles as psychology } from "./psychology";
import { profiles as vocational } from "./vocational";
import { profiles as hospitality } from "./hospitality";
import { profiles as fashionLifestyle } from "./fashion-lifestyle";
import { profiles as agriculture } from "./agriculture";
import { profiles as sports } from "./sports";
import { profiles as logistics } from "./logistics";
import { profiles as expansion } from "./expansion";

/** Assessment profiles keyed by specialization id, sub-specialization id or role profile override. */
export const assessmentProfiles: Record<string, AssessmentProfile> = {
  ...design,
  ...it,
  ...aiData,
  ...business,
  ...finance,
  ...marketing,
  ...media,
  ...healthcare,
  ...psychology,
  ...education,
  ...lawScience,
  ...vocational,
  ...frontier,
  ...hospitality,
  ...fashionLifestyle,
  ...agriculture,
  ...sports,
  ...logistics,
  ...expansion,
};
