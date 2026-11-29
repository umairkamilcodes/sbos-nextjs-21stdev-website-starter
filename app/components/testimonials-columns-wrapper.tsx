"use client";

import { TestimonialsColumn, type TestimonialItem } from "@/components/blocks/testimonials-columns-1";

const testimonials: TestimonialItem[] = [
  { text: "The AI receptionist books appointments while we sleep. We wake up to a full calendar.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", name: "Maria Rodriguez", role: "Clinic Owner" },
  { text: "Setup took an afternoon. Our WhatsApp, Instagram and website chat all land in one inbox.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", name: "John Chen", role: "Salon Director" },
  { text: "No more monthly automation fees. We pay for what we use and own our data.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", name: "Priya Patel", role: "Practice Manager" },
  { text: "It answers in Spanish at 10pm and Arabic at sunrise. Our customers love it.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop", name: "David Smith", role: "Restaurant Owner" },
  { text: "Every conversation lands on the right CRM contact with notes attached. Nothing floats.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop", name: "Fatima Al-Hassan", role: "Operations Lead" },
  { text: "The analytics showed us which channel actually converts. We doubled down and grew 40%.", image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop", name: "Li Wei", role: "Agency Founder" },
  { text: "Website, chat, bookings and follow-ups — one system instead of five subscriptions.", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop", name: "Sarah Johnson", role: "Studio Owner" },
  { text: "We migrated off three Zapier plans. Everything runs in one place now.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", name: "Carlos Silva", role: "Consultant" },
  { text: "Leads stopped dying in the inbox. The follow-up agent chases every single one.", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop", name: "Jennifer Brown", role: "Sales Director" },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function TestimonialsColumnsWrapper({
  showHeading = true,
}: {
  showHeading?: boolean;
} = {}) {
  return (
    <section className="py-16 relative">
      <div className="container z-10 mx-auto">
        {showHeading && (
          <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto">
            <div className="flex justify-center">
              <div className="border py-1 px-4 rounded-lg">Testimonials</div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter mt-5 text-center">
              What our users say
            </h2>
            <p className="text-center mt-5 opacity-75">
              Real outcomes from businesses running on the platform.
            </p>
          </div>
        )}
        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </div>
    </section>
  );
}
