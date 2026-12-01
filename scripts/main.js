/* ==========================================================================
   MEKA DEVELOPS — DUAL-INVENTION ENTRY POINT
   ========================================================================== */

import {
  initModeSwitcher,
  initDevelopingLens,
  initIntentMirror,
  initDrawersAndBrief
} from './interactions.js';

function bootstrapStudio() {
  const { openBriefFn } = initDrawersAndBrief();
  initDevelopingLens(openBriefFn);
  const { refreshPhysicsCanvas } = initIntentMirror();

  initModeSwitcher((mode) => {
    if (mode === 'mirror') {
      refreshPhysicsCanvas();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapStudio);
} else {
  bootstrapStudio();
}
