// A press on the e-coupon form's button before the page's scripts are ready: held, then sent once. Run: npm test
import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { EARLY_FORM_SCRIPT, HELD, LATE_MS, PRESS_AGAIN, takeOverForm } from "./early-form.ts";

const LATE = "Please call.";

/** The script on a page with one such form, as small as it can be: one box and the line under the button. */
function page(t: TestContext, ours = true) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const on: Record<string, (e: object) => void> = {};
  const sent: string[] = [];
  const makeForm = () => {
    const box = { name: "name", value: "" };
    let onSend = () => {};
    const note = { textContent: "", scrollIntoView() {} };
    const form = {
      box, elements: Object.assign([box], { namedItem: () => box }), note, isConnected: true, hasAttribute: () => ours, getAttribute: () => LATE,
      querySelector: (q: string): object => (q === "[data-early-note]" ? note : { click: () => press(form) }),
      addEventListener: (_: string, f: () => void) => (onSend = f), send: () => { onSend(); sent.push(box.value); },
    };
    return form;
  };
  const press = (f = form) => {
    const stopped = new Set<string>();
    on.submit({ target: f, preventDefault: () => stopped.add("browser"), stopImmediatePropagation: () => stopped.add("React") });
    if (stopped.size < 2) f.send(); // either one would send it
  };
  let form = makeForm();
  Object.assign(globalThis, { window: {} });
  new Function("window", "document", EARLY_FORM_SCRIPT)(window, { addEventListener: (type: string, f: (e: object) => void) => (on[type] = f) });
  return {
    sent,
    press: () => press(),
    type: (value: string) => { form.box.value = value; on.input({ target: { form } }); },
    /** React draws the page anew: an empty form takes the place of the one that was there. */
    redraw: () => { form.isConnected = false; form = makeForm(); },
    ready: () => takeOverForm(form as unknown as HTMLFormElement),
    says: () => form.note.textContent,
    holds: () => form.box.value,
  };
}

test("a press before the form is ready is held, and sent once when it is", (t) => {
  const p = page(t);
  p.type("Pat");
  p.press();
  p.press();
  assert.deepEqual([p.sent, p.says()], [[], HELD]);
  assert.equal(p.ready(), true);
  t.mock.timers.tick(LATE_MS);
  assert.deepEqual([p.sent, p.says()], [["Pat"], ""]);
  p.press();
  assert.equal(p.sent.length, 2, "the next press is the form's own");
});

test("after 15 seconds the guest is asked to call, and the request still goes when the form is ready", (t) => {
  const p = page(t);
  p.type("Pat");
  p.press();
  t.mock.timers.tick(LATE_MS);
  assert.deepEqual([p.sent, p.says()], [[], LATE]);
  p.ready();
  t.mock.timers.tick(0);
  assert.deepEqual([p.sent, p.says()], [["Pat"], ""]);
});

test("a guest who changes something while the press waits is asked to press again", (t) => {
  for (const redrawn of [false, true]) {
    const p = page(t);
    p.type("pat@example.com");
    p.press();
    p.type("pat@example.co");
    if (redrawn) p.redraw();
    p.ready();
    t.mock.timers.tick(LATE_MS);
    assert.deepEqual([p.sent, p.says()], [[], PRESS_AGAIN]);
    p.type("pat@example.com");
    p.press();
    assert.deepEqual([p.sent, p.says()], [["pat@example.com"], ""]);
    t.mock.timers.reset();
  }
});

test("without an early press nothing is sent by itself", (t) => {
  const p = page(t);
  assert.equal(p.ready(), false);
  p.type("Pat");
  t.mock.timers.tick(LATE_MS);
  assert.deepEqual(p.sent, []);
});

test("a page drawn anew keeps the words, and a held press goes once with them", (t) => {
  for (const pressed of [true, false]) {
    const p = page(t);
    p.type("Pat");
    if (pressed) p.press();
    p.redraw();
    assert.equal(p.ready(), true);
    assert.equal(p.ready(), false, "getting ready twice sends nothing more");
    t.mock.timers.tick(LATE_MS);
    assert.deepEqual([p.holds(), p.sent, p.says()], ["Pat", pressed ? ["Pat"] : [], ""]);
    p.redraw(); // the guest leaves the page and comes back to it
    p.ready();
    assert.equal(p.holds(), "");
    t.mock.timers.reset();
  }
});

test("other forms are left alone", (t) => {
  const p = page(t, false);
  p.press();
  assert.equal(p.sent.length, 1);
});
