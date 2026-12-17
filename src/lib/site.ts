export const site = {
  name: "RAZ-Coach",
  tagline: "Every session, sorted.",
  description:
    "Build a complete rugby training session in 30 seconds: animated drill diagrams, age-grade safe contact levels, Pitch Mode with voice cues, a season planner and squad tracker. Built for volunteer and club coaches.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.raz-coach.co.za",
  /** public contact address; set NEXT_PUBLIC_CONTACT_EMAIL in Vercel */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "support@raz-coach.co.za",
  /** hosted Polar checkout links */
  checkout: {
    founder: "https://buy.polar.sh/polar_cl_mTyaEaErTRxoF2Jm8qhoSmRi8cd23e9zwOyZ02NhE3D",
    pro: "https://buy.polar.sh/polar_cl_TXRuVQZCKicW6Qkj2mfGOzcVWBD2cgDJ1AIQC4YzDvW",
  },
  tiktokUrl: "https://www.tiktok.com/@raz69148",
};
