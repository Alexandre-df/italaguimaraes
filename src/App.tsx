import { ArrowDown, ArrowRight, Check, PawPrint } from "lucide-react";
import heroImg from "./assets/fae789dd8abc7719-image_80848cd9b6a8.webp";
import catImg from "./assets/665ef71356742886-image_3134b10f09ac.webp";
import seniorImg from "./assets/28fe71a4778c956a-image_9e2cb79b00b9.webp";
import { ContactForm } from "./components/ContactForm";
import { Eyebrow } from "./components/Eyebrow";
import { FaqSection } from "./components/FaqSection";
import { WA_GENERIC } from "./data/config";
import { seek, services, situations, steps } from "./data/content";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#33473B]">
      <header className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <Eyebrow>Comunicação Intuitiva Animal</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
            Seu animal tem algo a te dizer.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#33473B]/80">
            Escuta intuitiva, acolhedora e respeitosa para animais vivos e desencarnados.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={WA_GENERIC} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#33473B] px-6 py-3 text-sm font-medium text-[#FAF6EF]">
              Solicitar sessão <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#como-funciona" className="inline-flex items-center gap-2 rounded-full border border-[#33473B]/25 px-6 py-3 text-sm font-medium">
              Como funciona <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
        <img src={heroImg} alt="Tutora e animal em momento de conexão" className="w-full rounded-3xl object-cover shadow-sm" />
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Eyebrow>Quando buscar</Eyebrow>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {situations.map((s) => (
            <div key={s.title} className="rounded-2xl border border-[#33473B]/10 bg-white/70 p-6">
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-[#33473B]/80">{s.text}</p>
            </div>
          ))}
          <img src={catImg} alt="Gato em repouso" className="h-full w-full rounded-2xl object-cover" />
        </div>
      </section>

      <section id="como-funciona" className="mx-auto max-w-6xl px-6 py-16">
        <Eyebrow>Como funciona</Eyebrow>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {steps.map(({ n, icon: Icon, title, text }) => (
            <div key={n} className="rounded-2xl border border-[#33473B]/10 bg-white/70 p-6">
              <div className="flex items-center justify-between text-[#C6A15B]">
                <span className="text-sm font-bold">{n}</span>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[#33473B]/80">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-6xl px-6 py-16">
        <Eyebrow>Atendimentos</Eyebrow>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, badge, title, text, items }) => (
            <div key={title} className="rounded-2xl border border-[#33473B]/10 bg-white/70 p-6">
              <Icon className="h-5 w-5 text-[#C6A15B]" />
              {badge && <p className="mt-2 text-xs font-semibold uppercase tracking-wider">{badge}</p>}
              <h3 className="mt-2 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[#33473B]/80">{text}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#33473B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <img src={seniorImg} alt="Cuidado com animal idoso" className="w-full rounded-3xl object-cover" />
        <div className="space-y-4">
          <Eyebrow>O que você encontra</Eyebrow>
          {seek.map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#33473B]/10 bg-white/70 p-5">
              <h3 className="flex items-center gap-2 font-semibold">
                <PawPrint className="h-4 w-4 text-[#C6A15B]" />
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-[#33473B]/80">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <FaqSection />
      <ContactForm />
    </div>
  );
}
