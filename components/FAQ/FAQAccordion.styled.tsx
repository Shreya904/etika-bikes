import { useId, useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  questions: FAQItem[];
  /** Number of questions in each consecutive group; the groups render as separate blocks. */
  groupSizes?: number[];
}

/** Splits the flat list into its groups, keeping each question's position in the full list. */
export function groupQuestions(questions: FAQItem[], groupSizes?: number[]) {
  const indexed = questions.map((faq, index) => ({ faq, index }));
  if (!groupSizes || groupSizes.reduce((sum, size) => sum + size, 0) !== questions.length) {
    return [indexed];
  }
  let start = 0;
  return groupSizes.map((size) => {
    const group = indexed.slice(start, start + size);
    start += size;
    return group;
  });
}

export function FAQAccordion({ questions, groupSizes }: FAQAccordionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<Set<number>>(new Set([0]));

  const toggle = (index: number) => {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="space-y-10 lg:space-y-14">
      {groupQuestions(questions, groupSizes).map((group, groupIndex) => (
        <div key={groupIndex} className="tour-reveal">
          <div aria-hidden="true" className="bamboo-rule" />
          {group.map(({ faq, index }) => {
            const isOpen = open.has(index);
            const buttonId = `${baseId}-q-${index}`;
            const panelId = `${baseId}-a-${index}`;
            return (
              <div key={index} className="border-b border-bamboo-200">
                <h2 className="text-xl leading-snug sm:text-2xl">
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                    className="group grid min-h-16 w-full grid-cols-[2.25rem_minmax(0,1fr)_auto] items-start gap-3 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:gap-5"
                  >
                    <span
                      aria-hidden="true"
                      className={`tour-numeral pt-1 text-xl sm:text-2xl ${isOpen ? "tour-numeral-active" : ""}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`transition-colors group-hover:text-primary-700 ${
                        isOpen ? "text-primary-700" : "text-gray-900"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative mt-0.5 block h-9 w-9 shrink-0 rounded-full border-2 transition-colors group-hover:border-primary-700 ${
                        isOpen ? "border-primary-700 bg-primary-50" : "border-bamboo-300"
                      }`}
                    >
                      <span className="absolute left-1/2 top-1/2 block h-0.5 w-3.5 -translate-x-1/2 -translate-y-1/2 bg-primary-800" />
                      <span
                        className={`absolute left-1/2 top-1/2 block h-3.5 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-primary-800 transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      />
                    </span>
                  </button>
                </h2>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-3xl pb-8 pl-12 pr-2 text-lg leading-relaxed text-gray-800 sm:pl-[4.75rem] sm:pr-14">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
