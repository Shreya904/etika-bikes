"use client";

import { FAQAccordion as StyledFAQAccordion } from "./FAQAccordion.styled";
import type { Locale } from "@/i18n";

type FAQItem = { question: string; answer: string };

export function FAQAccordion({
  questions,
  groupSizes,
}: {
  questions: FAQItem[];
  locale?: Locale;
  groupSizes?: number[];
}) {
  return <StyledFAQAccordion questions={questions} groupSizes={groupSizes} />;
}
