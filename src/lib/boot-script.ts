export const MOTION_KEY = "ah:motion";
export const SOUND_KEY = "ah:sound";

/**
 * Runs before paint (inlined in <head>) so CSS animations already respect the
 * reduced-motion choice on first load.
 */
export const prefsBootScript = `(function(){try{var o=localStorage.getItem("${MOTION_KEY}");var s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var r=o==="reduce"||(o!=="full"&&s);document.documentElement.dataset.reducedMotion=r?"true":"false";}catch(e){}})();`;
