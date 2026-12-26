/*
 * The e-coupon form can be filled in seconds before the page's scripts are ready, on a slow phone or a weak signal.
 * A press on the button is then the browser's own: it opens the page again and the request is lost. This small inline
 * script (in the page's HTML, before the form) holds such a press and says so under the button. Once the form is ready,
 * ECouponForm calls takeOverForm, which presses the button again. After 15 seconds of waiting the line asks the guest to
 * call: the scripts may never come. A guest who changes something while the press waits is asked to press again, so that
 * no half-typed address is sent.
 *
 * A page that was changed before its scripts came (a browser's translator does that) is drawn anew by React, with an
 * empty form. The script therefore remembers the form that was typed in, and takeOverForm moves the words to the new one.
 *
 * No imports, so `node --experimental-strip-types` can run the test.
 */

export const HELD = "Sending your request. Please keep this page open.";
export const PRESS_AGAIN = "Please press the button again when you are done.";
export const LATE_MS = 15000;

/** Notes kept on the form itself: `live` = React handles it, `held` = a press waits (the 15 seconds' timer). */
type EarlyForm = HTMLFormElement & { live?: boolean; held?: number };
/** The form that was typed in or sent before the scripts came. */
type Win = Window & { __earlyForm?: EarlyForm };

/** Only for forms with data-late, which holds what the line says after 15 seconds. */
export const EARLY_FORM_SCRIPT = `(function(){function early(e){var f=e.target.form||e.target;return !f.live&&f.hasAttribute("data-late")&&(window.__earlyForm=f)}function say(f,s){f.querySelector("[data-early-note]").textContent=s}document.addEventListener("input",function(e){var f=early(e);if(f&&f.held){clearTimeout(f.held);f.held=0;say(f,${JSON.stringify(PRESS_AGAIN)})}},true);document.addEventListener("submit",function(e){var f=early(e);if(!f)return;e.preventDefault();e.stopImmediatePropagation();if(f.held)return;say(f,${JSON.stringify(HELD)});f.querySelector("[data-early-note]").scrollIntoView({block:"center"});f.held=setTimeout(function(){say(f,f.getAttribute("data-late"))},${LATE_MS})},true)})()`;

/**
 * Called once React handles the form: from now on a press is its own, and one that came before is made again.
 * Returns whether the guest had already begun, so the fill time can be counted from the page's start.
 */
export function takeOverForm(form: EarlyForm): boolean {
  const w = window as Win;
  const old = w.__earlyForm;
  delete w.__earlyForm;
  form.live = true;
  if (!old || (old !== form && old.isConnected)) return false;
  const note = form.querySelector("[data-early-note]")!;
  if (old !== form) {
    // The same form, drawn twice.
    for (const { name, value } of [...old.elements] as HTMLInputElement[]) {
      const box = name && (form.elements.namedItem(name) as HTMLInputElement | null);
      if (box) box.value = value;
    }
    note.textContent = old.querySelector("[data-early-note]")!.textContent;
  }
  // The line stays until the form is sent, by the guest or just below.
  form.addEventListener("submit", () => (note.textContent = ""), { once: true });
  if (old.held) {
    clearTimeout(old.held);
    // After the page's other start-up work, which stores the campaign (AttributionCapture) that goes with the request.
    setTimeout(() => form.querySelector<HTMLButtonElement>("[type=submit]")!.click());
  }
  return true;
}
