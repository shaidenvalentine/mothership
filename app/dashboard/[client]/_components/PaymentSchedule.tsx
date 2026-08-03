import type { DashboardContent } from "@/content/dashboards";

import { SectionHeading } from "./SectionHeading";

export function PaymentSchedule({ content }: { content: DashboardContent }) {
  const { payments } = content;
  return (
    <section className="mt-20 border-t border-jn-walnut/10 pt-14">
      <SectionHeading
        id="payments"
        eyebrow="No surprises"
        title="Payment schedule"
      />
      <dl className="mt-8">
        {payments.rows.map((row) => {
          const tbd = row.status === "tbd";
          return (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-4 border-b border-jn-walnut/10 py-4"
            >
              <div>
                <dt className={tbd ? "text-jn-charcoal/45" : "text-jn-charcoal/85"}>
                  {row.label}
                </dt>
                {row.note ? (
                  <p
                    className={`mt-0.5 text-sm ${tbd ? "text-jn-charcoal/35" : "text-jn-charcoal/60"}`}
                  >
                    {row.note}
                  </p>
                ) : null}
              </div>
              <dd className="shrink-0 text-right">
                {tbd ? (
                  <span className="text-sm text-jn-charcoal/40">TBD</span>
                ) : (
                  <>
                    <span className="text-lg text-jn-walnut">{row.amount}</span>
                    <span className="mt-0.5 block rounded-full text-xs text-jn-sage">
                      Not yet started
                    </span>
                  </>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-4 text-sm leading-relaxed text-jn-charcoal/55">
        {payments.footnote}
      </p>
    </section>
  );
}
