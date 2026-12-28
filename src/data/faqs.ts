import type { FaqItem } from "../types";
import { REIKI_ATIVO } from "./config";

export const faqs: FaqItem[] = [
  {
    q: "Meu pet já faleceu, ainda é possível?",
    a: "Sim, é possível. A comunicação também é oferecida para pets desencarnados: basta enviar uma foto dele, o nome e o que você gostaria de dizer ou perguntar. Não há prazo certo — pode ser semanas, meses ou anos depois, porque cada luto tem seu tempo. A sessão busca trazer uma mensagem de conforto e um fechamento afetivo, sem promessas absolutas e sem apagar a saudade, que faz parte do amor que ficou.",
  },
  {
    q: "Precisa ser presencial?",
    a: "Não. O atendimento é 100% online via WhatsApp, para todo o Brasil. A conexão intuitiva é feita à distância, a partir da foto do seu animal — ele pode estar dormindo no sofá, no ritmo dele.",
  },
  {
    q: "Quais animais podem participar?",
    a: "Cães, gatos e outros animais de companhia — vivos ou já desencarnados. Se o seu animal for de outra espécie, conte pelo WhatsApp e a Ítala confirma se consegue atender o caso.",
  },
  {
    q: "A comunicação intuitiva substitui o veterinário?",
    a: REIKI_ATIVO
      ? "Não, nunca. Nem a comunicação intuitiva, nem o Reiki, nem a Radiestesia diagnosticam, tratam ou prometem cura. São cuidados complementares, voltados ao vínculo, à compreensão emocional e ao equilíbrio. Questões de saúde devem sempre ser acompanhadas por um médico-veterinário."
      : "Não, nunca. Nem a comunicação intuitiva nem a Radiestesia diagnosticam, tratam ou prometem cura. São cuidados complementares, voltados ao vínculo, à compreensão emocional e ao equilíbrio. Questões de saúde devem sempre ser acompanhadas por um médico-veterinário.",
  },
  {
    q: "O que é radiestesia? Preciso acreditar para funcionar?",
    a: "A radiestesia é uma prática antiga de leitura energética: com um pêndulo e gráficos próprios, a Ítala investiga possíveis desequilíbrios energéticos e emocionais do animal e do ambiente, e indica formas de harmonização. Você não precisa acreditar de antemão — só precisa estar aberto a escutar o que a leitura traz e observar o seu animal com carinho. A Ítala explica tudo em linguagem simples, sem sensacionalismo, sem diagnóstico médico e sem promessas absolutas.",
  },
  {
    q: "O que eu envio antes da sessão?",
    a: "Uma foto recente e nítida do animal, o nome dele, a idade aproximada e as perguntas que você quer fazer. Se houver um contexto importante — uma mudança, uma perda, um comportamento novo — conte também.",
  },
  {
    q: "Como funciona a solicitação e o pagamento?",
    a: "Você não precisa preencher checkout no site. Primeiro, conversamos pelo WhatsApp para entender o seu caso e reunir os dados necessários. Em seguida, a Ítala envia diretamente para você a solicitação de pagamento via Pix à vista pelo Mercado Pago.",
  },
];
