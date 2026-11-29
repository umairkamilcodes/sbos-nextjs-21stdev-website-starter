import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion';
import { Heading } from '@/components/ui/heading';

export function FaqsSection() {
	return (
		<section className="pt-0 pb-8 md:pb-10">
			<div className="mx-auto max-w-7xl px-4 md:px-12 space-y-7">
			<div className="text-center mb-10">
				<Heading level="h2">Frequently Asked Questions</Heading>
			</div>
			<Accordion
				type="single"
				collapsible
				className="bg-background/60 backdrop-blur-sm w-full -space-y-px rounded-lg border border-border/40"
				defaultValue="item-1"
			>
				{questions.map((item) => (
					<AccordionItem
						value={item.id}
						key={item.id}
						className="relative border-x first:rounded-t-lg first:border-t last:rounded-b-lg last:border-b"
					>
						<AccordionTrigger className="px-4 py-4 text-[15px] leading-6 hover:no-underline">
							{item.title}
						</AccordionTrigger>
						<AccordionContent className="text-muted-foreground pb-4 px-4">
							{item.content}
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
			<p className="text-muted-foreground">
				Can&apos;t find what you&apos;re looking for? Contact our{' '}
				<a href="#" className="text-primary hover:underline">
					customer support team
				</a>
			</p>
			</div>
		</section>
	);
}

const questions = [
	{
		id: 'item-1',
		title: 'What is Second Brain OS?',
		content:
			'Second Brain OS gives your business trained AI employees that answer customers on WhatsApp, Instagram and your website — 24/7, in their language. Every conversation lands in your CRM, bookings go straight to your calendar, and you see it all in one dashboard.',
	},
	{
		id: 'item-2',
		title: 'How is this different from Zapier, Make or n8n?',
		content:
			'Those tools give you a canvas of nodes to wire up and maintain yourself. Second Brain OS gives you a dashboard: your AI employees, CRM, products, bookings and analytics already connected. You configure, you do not build — and when something needs a new capability, it ships as a service you switch on.',
	},
	{
		id: 'item-3',
		title: 'How much does it cost?',
		content:
			'You start from $36 one-time — there is no monthly subscription. Everything runs on pay-as-you-go credits that never expire, so a quiet month costs you nothing. You only ever pay for conversations and services you actually use.',
	},
	{
		id: 'item-4',
		title: 'Which AI models power my AI employees?',
		content:
			'You can bring your own API key — OpenAI, Anthropic, Google — and pay the model provider directly at cost, or run on our credits. Either way you are never locked to one model, and switching later takes minutes, not a migration.',
	},
	{
		id: 'item-5',
		title: 'What happens to my customer data?',
		content:
			'Every conversation, lead and booking is written to your own CRM — it is your data, exportable any time. Website analytics respect visitor consent, and personal details are only ever stored in your CRM, never scattered across third-party tools.',
	},
	{
		id: 'item-6',
		title: 'Who is this for?',
		content:
			'Clinics, salons, restaurants, coaches, agencies, e-commerce stores — any business that gets enquiries on WhatsApp, Instagram or its website and loses money when they go unanswered. If missed calls and slow replies cost you customers, this is built for you.',
	},
	{
		id: 'item-7',
		title: 'How do I get started?',
		content:
			'Book a demo. Bring one channel — say, your WhatsApp — and we will show your AI employee answering on it, booking a meeting, and logging the lead in your CRM before the call ends.',
	},
];
