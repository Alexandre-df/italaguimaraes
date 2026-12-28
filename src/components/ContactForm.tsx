import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { sessionOptions, waLink } from "../data/config";
import { Eyebrow } from "./Eyebrow";

export function ContactForm() {
  const [tutorName, setTutorName] = useState("");
  const [petName, setPetName] = useState("");
  const [sessionType, setSessionType] = useState(sessionOptions[0]);
  const [notes, setNotes] = useState("");

  const customWaUrl = useMemo(() => {
    const lines = [
      "Olá, Ítala! Vim pelo site italaguimaraes.com.br e gostaria de solicitar uma sessão.",
      tutorName ? `Tutor(a): ${tutorName}` : "",
      petName ? `Animal: ${petName}` : "",
      `Tipo de sessão: ${sessionType}`,
      notes ? `Mensagem: ${notes}` : "",
    ].filter(Boolean);
    return waLink(lines.join("\n"));
  }, [tutorName, petName, sessionType, notes]);

  return (
    <section id="solicitar" className="mx-auto max-w-3xl px-6 py-20">
      <Eyebrow>Solicitar sessão</Eyebrow>
      <h2 className="mt-3 text-3xl font-semibold text-[#33473B]">
        Conte um pouco sobre o seu animal
      </h2>
      <div className="mt-8 space-y-4 rounded-2xl border border-[#33473B]/15 bg-white/70 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Seu nome"
            value={tutorName}
            onChange={(e) => setTutorName(e.target.value)}
            className="rounded-xl border border-[#33473B]/20 bg-[#FAF6EF] px-4 py-3 text-sm outline-none"
          />
          <input
            type="text"
            placeholder="Nome do animal"
            value={petName}
            onChange={(e) => setPetName(e.target.value)}
            className="rounded-xl border border-[#33473B]/20 bg-[#FAF6EF] px-4 py-3 text-sm outline-none"
          />
        </div>
        <select
          value={sessionType}
          onChange={(e) => setSessionType(e.target.value)}
          className="w-full rounded-xl border border-[#33473B]/20 bg-[#FAF6EF] px-4 py-3 text-sm outline-none"
        >
          {sessionOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <textarea
          rows={3}
          placeholder="O que você gostaria de perguntar ou compartilhar?"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-xl border border-[#33473B]/20 bg-[#FAF6EF] px-4 py-3 text-sm outline-none"
        />
        <a
          href={customWaUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#33473B] px-6 py-3 text-sm font-medium text-[#FAF6EF]"
        >
          Conversar no WhatsApp
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
