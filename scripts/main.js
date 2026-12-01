/* ==========================================================================
   MEKA DEVELOPS — NATIVE ES MODULE ENTRY POINT
   ========================================================================== */

import { initAperture } from './aperture.js';
import {
  runCalibrationCurtain,
  initScrollAndRibbon,
  initCursorAndMagnetics,
  initRevealObserver,
  initProjectVault,
  initMechanismTabs,
  initProofSwitcher,
  initUtilitiesAndBrief
} from './interactions.js';

function bootstrapAtelier() {
  runCalibrationCurtain();
  initAperture('aperture-canvas');
  initScrollAndRibbon();
  initCursorAndMagnetics();
  initRevealObserver();
  initProjectVault();
  initMechanismTabs();
  initProofSwitcher();
  initUtilitiesAndBrief();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapAtelier);
} else {
  bootstrapAtelier();
}
