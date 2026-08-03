import type { DashboardContent } from "@/content/dashboards";

export function DashboardFooter({ content }: { content: DashboardContent }) {
  return (
    <footer className="mt-24 border-t border-jn-walnut/10 pt-8 pb-4">
      <p className="text-jn-charcoal/70">
        Questions anytime —{" "}
        {content.whatsappNumber ? (
          <>
            <a
              href={`https://wa.me/${content.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-jn-walnut underline decoration-jn-cork/50 underline-offset-4 transition hover:decoration-jn-cork"
            >
              WhatsApp Shaiden
            </a>
            ,{" "}
          </>
        ) : null}
        <a
          href={`mailto:${content.contactEmail}`}
          className="text-jn-walnut underline decoration-jn-cork/50 underline-offset-4 transition hover:decoration-jn-cork"
        >
          email him
        </a>
        , or{" "}
        <a
          href="#comments"
          className="text-jn-walnut underline decoration-jn-cork/50 underline-offset-4 transition hover:decoration-jn-cork"
        >
          drop a comment
        </a>
        .
      </p>
      <p className="mt-8 text-xs uppercase tracking-[0.22em] text-jn-cork">
        Mothership
      </p>
    </footer>
  );
}
