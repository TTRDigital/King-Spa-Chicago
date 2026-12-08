"use client";

import { useState } from "react";

export type PlanOption = { name: string; duration: string; price: number };
export type PlanCategory = { label: string; options: PlanOption[] };

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const chevron =
  "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><path d=%22M4 6l4 4 4-4%22 fill=%22none%22 stroke=%22%23a9844e%22 stroke-width=%221.5%22/></svg>')] bg-[length:16px] bg-[right_14px_center] bg-no-repeat";

/**
 * "Plan your day": the day pass plus one optional treatment from each menu,
 * with a running total. Every price comes from the pricing page's data.
 */
export function PlanYourDay({ admission, overnight, categories, note }: { admission: number; overnight: number; categories: PlanCategory[]; note: string }) {
  const [picked, setPicked] = useState<(number | null)[]>(() => categories.map(() => null));
  const [stay, setStay] = useState(false);
  const chosen = categories.flatMap((c, i) => {
    const p = picked[i];
    return p === null || p === undefined ? [] : [{ key: c.label, ...c.options[p] }];
  });
  const total = admission + (stay ? overnight : 0) + chosen.reduce((s, o) => s + o.price, 0);

  return (
    <div className="grid gap-[24px] lg:grid-cols-[1fr_400px] lg:gap-[40px]">
      <div className="grid content-start gap-[14px] sm:grid-cols-2">
        {categories.map((c, i) => {
          const id = `plan-${c.label.replace(/\W+/g, "-").toLowerCase()}`;
          return (
            <div key={c.label} className="rounded-[18px] border border-ink/10 bg-ivory p-[18px]">
              <label htmlFor={id} className="block font-text text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
                {c.label}
              </label>
              <select
                id={id}
                value={picked[i] ?? ""}
                onChange={(e) => {
                  const v = e.target.value === "" ? null : Number(e.target.value);
                  setPicked((p) => p.map((x, n) => (n === i ? v : x)));
                }}
                className={`mt-[10px] w-full cursor-pointer appearance-none rounded-[12px] border border-ink/15 bg-ivory py-[12px] pr-[40px] pl-[14px] font-text text-[15px] text-ink focus:border-gold focus:outline-none ${chevron}`}
              >
                <option value="">None</option>
                {c.options.map((o, n) => (
                  <option key={n} value={n}>
                    {`${o.name}${o.duration ? ` · ${o.duration}` : ""} — ${usd(o.price)}`}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
        <label className="flex cursor-pointer items-center gap-[14px] rounded-[18px] border border-ink/10 bg-ivory p-[18px] sm:col-span-2">
          <input type="checkbox" checked={stay} onChange={(e) => setStay(e.target.checked)} className="h-[20px] w-[20px] shrink-0 accent-[#a9844e]" />
          <span className="font-text text-[15px] text-ink">
            Staying overnight (after 2:00am) <span className="text-muted">+{usd(overnight)}</span>
          </span>
        </label>
      </div>

      <aside className="flex flex-col rounded-[24px] bg-espresso p-[28px] text-ivory md:p-[34px] lg:sticky lg:top-[120px] lg:self-start" aria-live="polite">
        <p className="font-text text-[11px] font-semibold tracking-[0.24em] text-gold-soft uppercase">Your day</p>
        <ul className="mt-[18px] divide-y divide-ivory/10 font-text text-[15px]">
          <li className="flex justify-between gap-[16px] py-[12px]">
            <span>Day pass</span>
            <span>{usd(admission)}</span>
          </li>
          {stay ? (
            <li className="flex justify-between gap-[16px] py-[12px]">
              <span>Overnight stay</span>
              <span>{usd(overnight)}</span>
            </li>
          ) : null}
          {chosen.map((o) => (
            <li key={o.key} className="flex justify-between gap-[16px] py-[12px]">
              <span>
                {o.name}
                {o.duration ? <span className="text-ivory/55"> · {o.duration}</span> : null}
              </span>
              <span>{usd(o.price)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-[10px] flex items-end justify-between gap-[16px] border-t border-gold-soft/40 pt-[18px]">
          <span className="font-text text-[12px] tracking-[0.2em] text-ivory/70 uppercase">Estimated total</span>
          <span className="font-display text-[52px] leading-none">{usd(total)}</span>
        </div>
        <p className="mt-[18px] font-text text-[13px] leading-[20px] text-ivory/60">{note}</p>
      </aside>
    </div>
  );
}
