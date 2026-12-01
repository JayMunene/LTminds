import { SITE_IMAGES } from "@/lib/media";

export type Clin = {
  slug: string; name: string; creds: string; img?: string; focus: string[];
  specialties: string[]; modalities: string[]; formats: string[]; avail: string; ins: string[]; bio: string; sample?: boolean;
};

export const SPECIALTIES = [
  { k: "Anxiety", d: "Steadying a mind that will not slow down." },
  { k: "Trauma", d: "Processing what the body and memory still carry." },
  { k: "Relationships", d: "Connection, communication and repair." },
  { k: "Burnout", d: "Resilience for demanding work and lives." },
  { k: "Youth & family", d: "Support for children, teens and parents." },
];
export const MODALITIES = ["CBT", "EMDR", "Somatic"];
export const FORMATS = ["Video", "In-Person"];
export const INSURANCE = ["Self-pay (fees on enquiry)", "Receipt for reimbursement", "Employer cover"];

export const CLINS: Clin[] = [
  { slug: "lisa-tiampati", name: "Lisa Tiampati", creds: "Founder & Lead Psychologist", img: SITE_IMAGES.lisa, focus: ["Anxiety & depression", "Relationships", "Youth & autism"], specialties: ["Anxiety", "Relationships", "Youth & family"], modalities: ["CBT"], formats: ["In-Person", "Video"], avail: "Accepting New Clients", ins: ["Self-pay (fees on enquiry)", "Receipt for reimbursement"], bio: "Registered Psychologist (Reg. No. C&P/P/0864/2024, registered as Lisa Kibathi). CBT, mindfulness-based cognitive therapy, person-centred and art therapy for all age groups." },
  { slug: "daniel-mwangi", name: "Dr. Daniel Mwangi", creds: "Psy.D.", focus: ["Trauma & EMDR", "Burnout", "Executive stress"], specialties: ["Trauma", "Burnout"], modalities: ["EMDR", "Somatic"], formats: ["Video", "In-Person"], avail: "Next opening this week", ins: ["Self-pay (fees on enquiry)", "Employer cover"], bio: "Illustrative profile showing how associate clinicians will appear.", sample: true },
  { slug: "priya-nair", name: "Dr. Priya Nair", creds: "PhD · LMFT", focus: ["Couples", "Attachment", "Life transitions"], specialties: ["Relationships", "Anxiety"], modalities: ["CBT"], formats: ["Video"], avail: "Accepting New Clients", ins: ["Receipt for reimbursement", "Employer cover"], bio: "Illustrative profile showing how associate clinicians will appear.", sample: true },
];

export type Track = "therapy" | "coaching"
export const SERVICES: { id: string; t: string; d: string; track: Track | "both" }[] = [
  { id: "intro", t: "Free 15-minute intro call", d: "A short, no-pressure conversation to see whether we are the right fit.", track: "both" },
  { id: "individual", t: "Individual Therapy", d: "CBT, trauma recovery and stress management, 50–60 minutes.", track: "therapy" },
  { id: "couples", t: "Couples Counseling", d: "Relationship dynamics, communication and systemic care.", track: "therapy" },
  { id: "executive", t: "Executive Burnout", d: "Burnout prevention and leadership resilience coaching.", track: "coaching" },
  { id: "workshops", t: "Guided Workshops", d: "Structured wellness intensives and psychoeducational groups.", track: "coaching" },
];

/**
 * External portals shown on the About page. Paste the real address between the quotes.
 * An empty address shows the card as "Link coming soon" instead of linking anywhere.
 */
export const PORTALS = {
  /** Counsellors and Psychologists Board (Kenya) registry, where Reg. No. C&P/P/0864/2024 can be verified */
  registry: "https://cprb.ecitizen.go.ke/verify",
  /** Partner wellness and telehealth portal */
  telehealth: "",
  /** Published research and press archive */
  press: "",
}
