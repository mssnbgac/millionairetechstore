import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const FAQS = [
  {
    category: "Orders & Payments",
    items: [
      {
        q: "How do I place an order?",
        a: "Browse our products, add items to your cart, and click Checkout. Follow the steps to enter your shipping and payment details. You'll receive a confirmation email once your order is placed.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit and debit cards (Visa, Mastercard), bank transfers, and cash on delivery for local orders within Birnin Gwari L.G.A.",
      },
      {
        q: "Can I modify or cancel my order after placing it?",
        a: "Orders can be modified or cancelled within 2 hours of placement. After that, the order may already be processed. Contact us immediately at 08050714164.",
      },
      {
        q: "Is my payment information secure?",
        a: "Yes. All payment data is encrypted and we do not store your full card details on our servers.",
      },
    ],
  },
  {
    category: "Shipping & Delivery",
    items: [
      {
        q: "How long does delivery take?",
        a: "Local deliveries (Birnin Gwari L.G.A) take 1–2 business days. Other Nigerian states take 3–7 business days. See our Shipping Info page for full details.",
      },
      {
        q: "Do you offer free shipping?",
        a: "Yes, standard shipping is free on all orders over $50. Orders below that amount have a flat shipping fee.",
      },
      {
        q: "How do I track my order?",
        a: "Once your order ships, you'll receive a tracking number by email. Use it to monitor your delivery status.",
      },
      {
        q: "What happens if my package is lost or damaged?",
        a: "Contact us within 7 days of the expected delivery date. We'll investigate and either reship or issue a full refund.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    items: [
      {
        q: "What is your return policy?",
        a: "We offer a 30-day return window. Items must be unused, in original packaging, and accompanied by proof of purchase.",
      },
      {
        q: "How long do refunds take?",
        a: "After we receive and inspect the returned item (1–2 days), refunds are processed in 3–5 business days. Your bank may take an additional 2–5 days to reflect the credit.",
      },
      {
        q: "Do I have to pay for return shipping?",
        a: "If the return is due to our error (wrong item, defective product), we cover return shipping. For change-of-mind returns, shipping costs are the customer's responsibility.",
      },
    ],
  },
  {
    category: "Products & Stock",
    items: [
      {
        q: "Are all products genuine / authentic?",
        a: "Yes. We only source products from authorised distributors and verified suppliers. Every item comes with its original manufacturer warranty.",
      },
      {
        q: "What does 'Low Stock' mean?",
        a: "It means fewer than 10 units are available. We recommend ordering soon to avoid missing out.",
      },
      {
        q: "Can I request a product that isn't listed?",
        a: "Yes! Email us at millionaireredlion@gmail.com with the product details and we'll do our best to source it for you.",
      },
    ],
  },
];

export function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <HelpCircle className="h-7 w-7 text-primary" />
          <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
        </div>
        <p className="text-muted-foreground">
          Can't find the answer you're looking for? Contact us at{" "}
          <a href="mailto:millionaireredlion@gmail.com" className="text-primary hover:underline">
            millionaireredlion@gmail.com
          </a>
        </p>
      </div>

      <div className="space-y-8">
        {FAQS.map(({ category, items }) => (
          <div key={category}>
            <h2 className="text-lg font-semibold mb-3 text-primary">{category}</h2>
            <Accordion type="single" collapsible className="border rounded-xl overflow-hidden">
              {items.map(({ q, a }, i) => (
                <AccordionItem key={i} value={`${category}-${i}`} className="px-1">
                  <AccordionTrigger className="text-sm font-medium text-left px-4 hover:no-underline">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground px-4 pb-4 leading-relaxed">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  );
}
