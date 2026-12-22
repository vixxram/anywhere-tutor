// Wording of the VIS French calls page. Kept as data so a French version can follow.

export const VIS_FRENCH = {
  title: "VIS French calls",
  intro: "Paid participants of the TCF Canada French calls run with Vikesh Immigration Services.",
  link: "See who has paid for each batch",
  back: "Today",
  loading: "Loading the list from the VIS portal…",
  empty: "No paid candidates yet.",
  error: "The list could not be loaded from the VIS portal. Try again in a few minutes.",
  retry: "Try again",
  footer: "This list comes live from the VIS portal and is not saved in NuLekol.",
  timeZone: "Mauritius time",
  to: "to",
  sessions: "Sessions",
  paid: "paid",
  paidOn: "Paid on",
  confirmed: "Confirmed",
  needsMore: (n: number) => `Needs ${n} more paid`,
  call: "Call",
  whatsapp: "WhatsApp",
  email: "Email",
} as const;

/** A batch is confirmed once this many candidates have paid. */
export const VIS_FRENCH_MINIMUM = 3;
