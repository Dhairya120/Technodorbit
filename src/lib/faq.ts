export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sourceLabel: string;
}

export const FAQ_COPY = {
  heading: "Questions before you start",
  subtitle:
    "Tap any question to see simple, straight answers about how our team builds for your business.",
  consoleTitle: "Techno Dorbit Help",
  footerPrompt: "Still have a question? Write to",
  contactEmail: "technodorbit@gmail.com",
  contactPhone: "+91 96875 67294",
  contactPhoneHref: "tel:+919687567294",
} as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "services",
    question: "What can Techno Dorbit build for my business?",
    answer:
      "We build business websites, online stores (Shopify & WordPress), Android and iPhone apps, custom billing and customer software (CRM & ERP), plus logo design, videos and Google SEO — all in one place.",
    sourceLabel: "Our Services",
  },
  {
    id: "ownership",
    question: "Will I fully own my website, app and data?",
    answer:
      "Yes, 100%. All website files, designs, domains and customer records stay in your own account. You never get locked in and you always remain the full owner of everything we build.",
    sourceLabel: "100% Ownership",
  },
  {
    id: "integrations",
    question: "Can you connect this with WhatsApp, Tally or UPI?",
    answer:
      "Yes. We connect your website or software with WhatsApp messages, Razorpay or UPI payments, Tally, Excel sheets and GST billing so daily orders and follow-ups run automatically.",
    sourceLabel: "Easy Connections",
  },
  {
    id: "timeline",
    question: "How many days does it take to get ready?",
    answer:
      "A clean business website or online store usually gets ready in 2 to 3 weeks. Bigger mobile apps and custom software are built step by step, and we show you working progress every week.",
    sourceLabel: "Fast Delivery",
  },
  {
    id: "security",
    question: "Will my customer and business data stay safe?",
    answer:
      "Yes. Your orders, customer numbers and business records stay protected on your own private server with strong login locks and regular backups. No outsider can view your data.",
    sourceLabel: "Data Safety",
  },
  {
    id: "support",
    question: "What if I need changes or help after launch?",
    answer:
      "Our team stays with you after launch too. Whenever you want to add new products, change text, improve speed or grow on Google, we take care of everything smoothly.",
    sourceLabel: "Ongoing Support",
  },
] as const;
