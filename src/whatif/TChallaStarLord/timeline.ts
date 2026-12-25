export const FPS = 60;
export const TOTAL_FRAMES = 6263;

export const SCENE_CUTS = {
  hook: 0,
  galaxy: 1163,
  heist: 2228,
  betrayal: 3437,
  homecoming: 4654,
  epilogue: 5588,
} as const;

export const SCENE_DURATIONS = {
  hook: SCENE_CUTS.galaxy - SCENE_CUTS.hook,
  galaxy: SCENE_CUTS.heist - SCENE_CUTS.galaxy,
  heist: SCENE_CUTS.betrayal - SCENE_CUTS.heist,
  betrayal: SCENE_CUTS.homecoming - SCENE_CUTS.betrayal,
  homecoming: SCENE_CUTS.epilogue - SCENE_CUTS.homecoming,
  epilogue: TOTAL_FRAMES - SCENE_CUTS.epilogue,
} as const;
