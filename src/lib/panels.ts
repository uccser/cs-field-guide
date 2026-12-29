// The labels on the content's panels, by type.

import { msg } from "./msgids";

export const PANEL_LABELS = {
  "teacher-note": msg("Teacher Note"),
  "additional-information": msg("Additional Information"),
  curiosity: msg("Curiosity"),
  challenge: msg("Challenge"),
  caution: msg("Caution"),
  "jargon-buster": msg("Jargon Buster"),
  spoiler: msg("Spoiler!"),
  project: msg("Project"),
  exercise: msg("Exercise"),
};

export type PanelType = keyof typeof PANEL_LABELS;
