import { useEffect } from "react";

export const INTRO_STORAGE_KEY = "otronix-intro";

/** Runs in <head> before paint: marks the session so the intro shows once per visit. */
export const introHeadScript = `try{if(sessionStorage.getItem("${INTRO_STORAGE_KEY}"))document.documentElement.dataset.intro="seen"}catch(e){}`;

/**
 * First-visit intro: navy screen, white wordmark, thin loading bar, wordmark slides right and
 * fades. The animation is CSS only (see styles.css), ignores pointer input and always ends, so
 * it can never block the site.
 */
export function IntroLoader() {
  useEffect(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Private mode: the intro simply shows again on the next full load.
    }
    const timer = window.setTimeout(() => {
      document.documentElement.dataset["intro"] = "seen";
    }, 2800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="intro-loader" aria-hidden="true">
      <div className="flex flex-col items-center gap-6">
        <span className="intro-loader-mark text-3xl font-extrabold tracking-[0.35em] text-foreground sm:text-5xl">
          OTRONIX
        </span>
        <span className="intro-loader-bar block h-px w-48 overflow-hidden bg-border sm:w-64">
          <span />
        </span>
      </div>
    </div>
  );
}

/** Seconds page animations should wait so they start as the intro clears. */
export function introDelay(): number {
  if (typeof document === "undefined") return 0;
  if (document.documentElement.dataset["intro"] === "seen") return 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  return 2;
}
