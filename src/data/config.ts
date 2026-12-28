/* REIKI: mude para true quando a Ítala concluir o treinamento */
export const REIKI_ATIVO = false;

export const WHATSAPP_NUMBER = "5561981545409";

export const waLink = (msg: string) =>
  "https://wa.me" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);

export const WA_GENERIC = waLink(
  "Olá, Ítala! Vim pelo site italaguimaraes.com.br e gostaria de conversar para solicitar uma sessão."
);

export const sessionOptions: string[] = [
  "Comunicação com animal vivo",
  "Comunicação com pet desencarnado",
  /* REIKI: descomente quando a Ítala concluir o treinamento
  "Reiki",
  */
  "Radiestesia Terapêutica",
  "Sessão combinada",
  "Não sei, preciso de orientação",
];

