"use client";

import { motion } from "framer-motion";
import { CaseStudyTestimonialSlider } from "@/components/blocks/caset-study-testimonial-slider";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    affiliation: "Owner, Dental Clinic",
    quote:
      "Our WhatsApp used to go quiet after 6pm and we lost those patients. Now the AI employee books them in overnight — we walked in Monday to nine new appointments.",
    imageSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=120&fit=crop",
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    affiliation: "Founder, Fitness Coaching Studio",
    quote:
      "I was paying for three subscriptions to duct-tape my funnel together. Second Brain OS replaced all of them — one dashboard, no monthly fee, and the credits I bought in March are still there.",
    imageSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=120&fit=crop",
  },
  {
    id: 3,
    name: "Emily Watson",
    affiliation: "Manager, Restaurant Group",
    quote:
      "Half our reservations come through Instagram DMs. The AI employee answers in English or Arabic, takes the booking, and every guest is in our CRM for the next promotion.",
    imageSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=120&fit=crop",
  },
  {
    id: 4,
    name: "David Park",
    affiliation: "Owner, E-commerce Store",
    quote:
      "I plugged in my own OpenAI key and pay the model at cost. No markup, no lock-in — and when a customer asks about an order at 2am, someone answers.",
    imageSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=120&fit=crop",
  },
];

// "flow" = the reading series as numbered steps, one per blog post plus the
// optional call: which product you buy, what it costs, and what it unlocks.
// Shown on the home page under the diagram.
const flowSlides = [
  {
    id: 1,
    name: "Buy the AI Receptionist, $36 one-time",
    affiliation: "Step 1 of 25: live on any channel in 30 minutes",
    quote:
      "Configure your receptionist and deploy it to your Website, WhatsApp, Instagram or Telegram. No subscription: usage is billed as pay-as-you-go credits that never expire.",
    imageSrc: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=100&h=120&fit=crop",
  },
  {
    id: 2,
    name: "Claude Code trainer, included in your $36",
    affiliation: "Step 2: your AI trains your AI",
    quote:
      "Describe your business in plain English. The trainer writes the system prompt, attaches the tools and updates every channel from one conversation.",
    imageSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=100&h=120&fit=crop",
  },
  {
    id: 3,
    name: "Send data anywhere, mid-chat, included",
    affiliation: "Step 3: Google Sheets, webhooks and more",
    quote:
      "When the receptionist captures a lead it posts the data to a sheet, your own system or any webhook, while the conversation is still happening.",
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=120&fit=crop",
  },
  {
    id: 4,
    name: "Humanising masterclass, included in your $36",
    affiliation: "Step 4: voice and the Humaniser prompt",
    quote:
      "The ElevenLabs voice deep dive and the Humaniser prompt, so your receptionist stops sounding like a form letter, especially on the phone.",
    imageSrc: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=100&h=120&fit=crop",
  },
  {
    id: 5,
    name: "Every conversation lands in your CRM, included",
    affiliation: "Step 5: one inbox, human takeover any time",
    quote:
      "Chats from every channel sync to one self-hosted CRM inbox, on the right contact, with a human able to step in whenever you want.",
    imageSrc: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=100&h=120&fit=crop",
  },
  {
    id: 6,
    name: "Calendly booking and availability, $98 one-time",
    affiliation: "Step 6: appointments land on your calendar",
    quote:
      "Your receptionist checks real availability and books the slot inside the chat, on every channel, before the lead goes cold.",
    imageSrc: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=100&h=120&fit=crop",
  },
  {
    id: 7,
    name: "Search, reschedule and cancel, $198 one-time",
    affiliation: "Step 7: the full appointment lifecycle",
    quote:
      "Customers find, move and cancel their own bookings in chat. The receptionist verifies who it is talking to first, in any language.",
    imageSrc: "https://images.unsplash.com/photo-1435527173128-983b87201f4d?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1435527173128-983b87201f4d?w=100&h=120&fit=crop",
  },
  {
    id: 8,
    name: "Clone Yourself, $98, or the Website Operator",
    affiliation: "Step 8: your receptionist's brain",
    quote:
      "A public knowledge base your receptionist answers from on every channel. Buy it alone for the site you have, or get it inside the Website Operator.",
    imageSrc: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=100&h=120&fit=crop",
  },
  {
    id: 9,
    name: "SBOS Website Operator, $549 one-time",
    affiliation: "Step 9: the agent that makes this website live",
    quote:
      "The design is free and open source. The Operator personalises it, deploys it, and runs the forms, data, blog, knowledge and analytics for you.",
    imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=120&fit=crop",
  },
  {
    id: 10,
    name: "Host for $0, part of the Website Operator",
    affiliation: "Step 10: your own domain, no hosting bill",
    quote:
      "Next.js on Vercel, static first, free until roughly 100,000 visitors a month. The Operator deploys it on its first run.",
    imageSrc: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=100&h=120&fit=crop",
  },
  {
    id: 11,
    name: "Analytics from day one, part of the Operator",
    affiliation: "Step 11: see what converts",
    quote:
      "Registering your domain creates the dashboard, the share link and the Lead, Purchase and Click goals. The most instructive month of the site is measured.",
    imageSrc: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=100&h=120&fit=crop",
  },
  {
    id: 12,
    name: "Forms that feed your CRM, part of the Operator",
    affiliation: "Step 12: get leads, get booked, get paid",
    quote:
      "Native forms, Tally with Stripe, and Calendly. Three jobs, and every submission lands on the contact record instead of an inbox.",
    imageSrc: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=100&h=120&fit=crop",
  },
  {
    id: 13,
    name: "Event-driven emails, part of the Operator",
    affiliation: "Step 13: booking confirmations to the weekly newsletter",
    quote:
      "Lead and Purchase events fire the right email from your own Gmail. The Operator writes the script and fills in your company details.",
    imageSrc: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=100&h=120&fit=crop",
  },
  {
    id: 14,
    name: "Products, company and team records, part of the Operator",
    affiliation: "Step 14: change a price once, everywhere",
    quote:
      "Your catalogue, company details and your own profile live as records. The site, the receptionist and your emails all read from them.",
    imageSrc: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=120&fit=crop",
  },
  {
    id: 15,
    name: "Consent, identity and CRM sync, part of the Operator",
    affiliation: "Step 15: privacy done right",
    quote:
      "Visitors are anonymous until they say yes. Names and emails live in your CRM only. A record you can put in front of any regulator.",
    imageSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&h=120&fit=crop",
  },
  {
    id: 16,
    name: "Trackable links, part of the Operator",
    affiliation: "Step 16: know the moment they click",
    quote:
      "A tagged link in WhatsApp, Instagram or email lands a Click on the contact and scores it. Sorting by score tells you who to call today.",
    imageSrc: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=120&fit=crop",
  },
  {
    id: 17,
    name: "Server-side conversion tracking, $2,500, done with you",
    affiliation: "Step 17: Meta sees all ten of your sales",
    quote:
      "Your website tells Meta and Google directly, post-consent. Ad costs drop because the algorithm finally sees the full picture. Includes the Analytics & Ads Agent.",
    imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=120&fit=crop",
  },
  {
    id: 18,
    name: "What a Second Brain OS is",
    affiliation: "Step 18: the half that works for you",
    quote:
      "Everything above was an employee for your customers. Retrieval, MCP tools and skills, the same machinery, pointed at yourself.",
    imageSrc: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=100&h=120&fit=crop",
  },
  {
    id: 19,
    name: "Claude Code Knowledge Work Coach, $36 one-time",
    affiliation: "Step 19: hooks, git, memory and QMD in one hour",
    quote:
      "Sets up Claude Code properly on day one so your notes become a second brain, searched by meaning, on your own machine.",
    imageSrc: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=100&h=120&fit=crop",
  },
  {
    id: 20,
    name: "Which MacBook to buy",
    affiliation: "Step 20: RAM, not a Mac Mini",
    quote:
      "Your Air is idle 95% of the time. A three-line buying guide, and why the private half of the system wants a laptop, not a desktop.",
    imageSrc: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=100&h=120&fit=crop",
  },
  {
    id: 21,
    name: "Productivity Coach, $198 one-time",
    affiliation: "Step 21: Claude Code from an iPad Mini",
    quote:
      "Half of what the Coach sets up: a private tunnel between your devices, a terminal session that survives lost wifi, and a backup you can push from anywhere.",
    imageSrc: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=100&h=120&fit=crop",
  },
  {
    id: 22,
    name: "Productivity Coach, $198 one-time",
    affiliation: "Step 22: the weekly loop that catches you early",
    quote:
      "Daily recaps from your logs, a weekly retro, next week's strategy, and a check on every task before it gets through.",
    imageSrc: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=100&h=120&fit=crop",
  },
  {
    id: 23,
    name: "Your whole team, available separately",
    affiliation: "Step 23: specialists, services and Calendly Teams",
    quote:
      "Employee records, per-specialist menus and the setup agent that wires Calendly Teams. A custom implementation, booked by call.",
    imageSrc: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=100&h=120&fit=crop",
  },
  {
    id: 24,
    name: "Agency cohort, $1,100 or $289 a week",
    affiliation: "Step 24: install once, retain for the reading",
    quote:
      "Four live weeks from 1 October 2026. Every agent above on your own account, the calculator, and how to sell it to a client.",
    imageSrc: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&h=120&fit=crop",
  },
  {
    id: 25,
    name: "Need a hand? Book a 30-minute call, $63",
    affiliation: "Step 25: optional, 1:1 with a human",
    quote:
      "A 30-minute call you can book any time. We walk through your setup with you, live.",
    imageSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=500&fit=crop",
    thumbnailSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=100&h=120&fit=crop",
  },
];

const slideSets = { testimonials, flow: flowSlides };

export default function TestimonialSliderWrapper({
  slides = "testimonials",
  wide = false,
}: {
  slides?: keyof typeof slideSets;
  wide?: boolean;
} = {}) {
  return (
    <div className={wide ? "px-4 md:px-8 mx-auto w-full max-w-7xl" : "px-4 md:px-12 mx-auto max-w-6xl"}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <CaseStudyTestimonialSlider reviews={slideSets[slides]} />
      </motion.div>
    </div>
  );
}
