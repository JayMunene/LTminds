"use client";
import { PageHeader, Reveal } from "@/components/ui";

type Doc = { crumb: string; title: string; intro: string; sections: [string, string[]][] };

const CRISIS: [string, string[]] = ["If you are in crisis", [
  "Emergency services: 999 or 112.",
  "Befrienders Kenya: +254 722 178 177 (Mon–Fri, 9am–5pm).",
  "National Child Helpline: 116 (24 hours).",
]];
const NOTE = "This page summarises our current position while the full document is being finalised and reviewed. For questions, email lisa@ltminds.com.";

export const DOCS: Record<string, Doc> = {
  privacy: { crumb: "Privacy Policy", title: "Privacy Policy", intro: "How LT Minds handles the details you share with us.", sections: [
    ["What we collect", ["Only what is needed to respond to your enquiry: your name, email, phone and the details you choose to enter in a form.", "Our forms never ask for health or clinical history. Please do not include it in free-text boxes."]],
    ["How it is used", ["Form submissions are sent to lisa@ltminds.com so we can reply, and to arrange appointments you ask for.", "Each form asks for your consent before it is sent."]],
    ["Your choices", ["You can ask what we hold about you, or ask us to correct or delete it, by emailing lisa@ltminds.com."]],
    ["Status", [NOTE]],
  ] },
  terms: { crumb: "Terms of Use", title: "Terms of Use", intro: "How sessions and appointments work.", sections: [
    ["Session policies", [
      "At least 24 hours' notice to cancel or reschedule. Less than 24 hours' notice is charged at 50% of the session fee.",
      "Sessions begin and end on time. Late arrival may shorten the session.",
      "Appointments are confirmed once the required payment is received.",
      "If LT Minds cancels, you are offered another appointment or an appropriate refund.",
    ]],
    ["Sessions and fees", ["Individual, couples, initial consultation and coaching sessions run 50 to 60 minutes.", "Fees are shared on enquiry."]],
    ["Using this website", ["The information on this site is general and does not replace professional advice. No outcome is guaranteed."]],
    ["Status", [NOTE]],
  ] },
  disclaimer: { crumb: "Disclaimer & Crisis Support", title: "Disclaimer & Crisis Support", intro: "Please read this if you or someone near you may be in danger.", sections: [
    ["Not an emergency service", ["LT Minds is not an emergency service. Therapy and coaching are not a replacement for emergency care.", "Coaching is not a substitute for mental health treatment. We cannot guarantee results."]],
    CRISIS,
  ] },
  confidentiality: { crumb: "Confidentiality", title: "Confidentiality", intro: "Trust is the foundation of our work.", sections: [
    ["Our commitment", ["What you share with us is treated with care and respect, and kept private within the practice.", "Photos, names and testimonials are only ever published with written permission."]],
    ["Status", [NOTE]],
  ] },
};

export default function Legal({ doc }: { doc: keyof typeof DOCS }) {
  const d = DOCS[doc];
  return (
    <>
      <PageHeader crumb={d.crumb} eyebrow="Legal" title={d.title}>{d.intro}</PageHeader>
      <section className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        {d.sections.map(([h, ps]) => (
          <Reveal key={h} className="mb-12">
            <h2 className="font-serif text-3xl text-forest sm:text-4xl">{h}</h2>
            <ul className="mt-4 space-y-3">{ps.map((p) => <li key={p} className="leading-relaxed text-muted">{p}</li>)}</ul>
          </Reveal>
        ))}
      </section>
    </>
  );
}
