import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/faqs";
import { Eyebrow } from "./Eyebrow";

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="duvidas" className="mx-auto max-w-3xl px-6 py-16">
      <Eyebrow>Dúvidas frequentes</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold text-[#33473B]">
        Perguntas comuns
      </h2>
      <div className="mt-8 divide-y divide-[#33473B]/15 border-y border-[#33473B]/15">
        {faqs.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.q} className="py-4">
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 text-left font-medium text-[#33473B]"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-3 text-sm leading-relaxed text-[#33473B]/80">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
