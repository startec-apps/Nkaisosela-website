import { AppContent, SheetRow } from "../types";

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getKeywords(text: string): string[] {
  const stopWords = new Set([
    "a", "an", "the", "is", "are", "was", "were", "do", "does", "did",
    "you", "your", "we", "our", "i", "me", "my", "to", "of", "for", "in",
    "on", "at", "with", "and", "or", "can", "how", "what", "where", "when",
    "which", "who", "about", "please", "tell", "have", "get", "need", "want"
  ]);
  return normalizeText(text)
    .split(" ")
    .filter((w) => w.length > 2 && !stopWords.has(w));
}

export function getSupportReply(
  query: string,
  content?: Partial<AppContent>,
  productsFallback?: SheetRow[]
): string {
  const q = normalizeText(query);
  const keywords = getKeywords(query);

  const siteName =
    content?.settings?.site_name || "Nkaisosela Suppliers & General Dealers Ltd";
  const phone = content?.settings?.phone || "+260 970 426 228";
  const email = content?.settings?.email || "info@nkaisoselasuppliers.com";
  const address =
    content?.settings?.address ||
    "Chanika Lodge, Shop #3, Kapiri Mposhi, Central Province, Zambia";
  const services = content?.services || [];
  const faqs = content?.faqs || [];
  const products = content?.products || productsFallback || [];
  const careers = content?.careers || [];

  if (!q) {
    return "Please type a question and we will be happy to assist you.";
  }

  // Greetings
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) {
    return `Hello! Welcome to ${siteName}. You can ask about our services, office location, business hours, or how to request a quotation.`;
  }

  // Thanks / Closing
  if (/^(thanks|thank you|appreciate|bye|goodbye)\b/.test(q)) {
    return `You are very welcome! Reach out anytime if you need a quotation or further assistance—call us on ${phone} or email ${email}.`;
  }

  // Match specific FAQ first if strong keyword overlap
  if (faqs.length > 0 && keywords.length > 0) {
    let bestFaq: { question: string; answer: string; score: number } | null = null;
    for (const faq of faqs) {
      const faqText = normalizeText(`${faq.question} ${faq.answer}`);
      const score = keywords.reduce(
        (acc, kw) => (faqText.includes(kw) ? acc + 1 : acc),
        0
      );
      if (score >= 2 && (!bestFaq || score > bestFaq.score)) {
        bestFaq = { question: faq.question, answer: faq.answer, score };
      }
    }
    if (bestFaq) {
      return `${bestFaq.answer}`;
    }
  }

  // Quotation / Pricing / Ordering
  if (
    /\b(quote|quotation|price|pricing|cost|order|buy|purchase|invoice|proforma|tender)\b/.test(
      q
    )
  ) {
    return `To request a formal quotation, visit our Contact page and select "Request a Quotation", or email your list of items to ${email} (or call ${phone}). Our team responds within one business day.`;
  }

  // Office location & directions
  if (
    /\b(location|address|where|office|find|direction|directions|map|kapiri|province)\b/.test(
      q
    )
  ) {
    return `Our head office is located at ${address}. We supply clients across all 10 provinces of Zambia. You can also view our map and get Google Maps directions on the Contact page.`;
  }

  // Business hours
  if (/\b(hour|hours|open|opening|close|closing|time|saturday|weekend)\b/.test(q)) {
    return `Our office is open Monday to Friday from 08:00 to 17:00, and on Saturday from 08:30 to 13:00.`;
  }

  // Direct contact details
  if (/\b(contact|phone|call|email|reach|number|whatsapp|talk|speak|human)\b/.test(q)) {
    return `You can reach our team directly by phone at ${phone}, by email at ${email}, or through the message form on our Contact page.`;
  }

  // Specific service lookup
  if (services.length > 0 && keywords.length > 0) {
    const matchedService = services.find((s) => {
      const text = normalizeText(`${s.title} ${s.desc} ${s.category}`);
      return keywords.some((kw) => text.includes(kw));
    });
    if (
      matchedService &&
      !/\b(our services|what services|all services|services do you)\b/.test(q)
    ) {
      return `${matchedService.title}: ${matchedService.desc}\n\nTo request a quote for this service, visit the Contact page or email ${email}.`;
    }
  }

  // General services overview
  if (/\b(service|services|offer|provide|supply|general dealing|wholesale|retail|delivery)\b/.test(q)) {
    if (services.length > 0) {
      const titles = services
        .slice(0, 6)
        .map((s) => `• ${s.title}`)
        .join("\n");
      return `Here are our core services at ${siteName}:\n${titles}\n\nVisit the Services page for full details or contact us for a tailored quotation.`;
    }
    return `We provide general wholesale and retail supply, procurement, and delivery across Zambia. Visit our Services page or contact ${email} for details.`;
  }

  // Products / Catalog inquiry
  if (/\b(product|products|item|items|stock|catalog|inventory|goods)\b/.test(q)) {
    if (products.length > 0) {
      const matchedItems = products
        .filter((p) => {
          const text = normalizeText(
            `${p.Name || p.name || ""} ${p.Category || p.category || ""} ${p.Description || ""}`
          );
          return keywords.length > 0 && keywords.some((kw) => text.includes(kw));
        })
        .slice(0, 4);

      if (matchedItems.length > 0) {
        const list = matchedItems
          .map((p) => `• ${p.Name || p.name || "Item"}`)
          .join("\n");
        return `We carry items matching your search:\n${list}\n\nContact ${email} or call ${phone} for current pricing and availability.`;
      }
    }
    return `We supply commercial, industrial, and everyday business goods across Zambia. Send your item list via the Contact page or ${email} and we will confirm stock and pricing.`;
  }

  // Registration, Compliance & About
  if (/\b(pacra|zra|tpin|register|registered|legal|tax|compliance|about|who are you|company)\b/.test(q)) {
    return `${siteName} is a Zambian-owned private company incorporated on November 24, 2022 under the Companies Act No. 10 of 2017 (PACRA No. 120220042415, ZRA TPIN 2000795009).`;
  }

  // Careers / Jobs
  if (/\b(career|careers|job|jobs|hiring|vacancy|vacancies|cv|apply)\b/.test(q)) {
    if (careers.length > 0) {
      const openRoles = careers
        .slice(0, 4)
        .map((c) => `• ${c.title} (${c.department})`)
        .join("\n");
      return `We currently have these openings:\n${openRoles}\n\nYou can also send your CV on the Careers page.`;
    }
    return `You can view openings or submit a general CV application on our Careers page, or email ${email}.`;
  }

  // Polite fallback
  return `Thank you for your question. For specific assistance with that request, please reach our team on ${phone}, email ${email}, or send a message on the Contact page.`;
}
