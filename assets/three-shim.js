// Tiny helper: lets three.js add-ons (here, the HDRI loader) use the copy of
// three.js that is built into A-Frame, instead of downloading a second copy.
// No need to edit this file.
const T = window.AFRAME.THREE;
export const {
  DataTextureLoader, DataUtils, FloatType, HalfFloatType, LinearFilter, LinearSRGBColorSpace,
} = T;
