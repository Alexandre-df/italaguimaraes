import {
  Camera,
  /* REIKI: descomente o ícone Hand ao reativar o Reiki
  Hand,
  */
  Heart,
  Leaf,
  MessageCircle,
  Moon,
  Orbit,
  Sparkles,
  Sun,
} from "lucide-react";
import type {
  SeekItem,
  ServiceItem,
  SituationItem,
  StepItem,
} from "../types";
import { REIKI_ATIVO } from "./config";

export const situations: SituationItem[] = [
  {
    title: "“Por que ele mudou de repente?”",
    text: "Mudança de comportamento, apatia, agitação ou um hábito novo que você ainda não conseguiu entender.",
  },
  {
    title: "“O que está deixando ela tão ansiosa?”",
    text: "Ansiedade, medo de barulhos, de ficar sozinho ou de pessoas e lugares novos.",
  },
  {
    title: "“Como ele está com a chegada do novo pet — ou do bebê?”",
    text: "Adaptações em casa pedem escuta: um novo animal, um bebê, uma mudança de endereço ou de rotina.",
  },
  {
    title: "“Como posso cuidar melhor nessa fase?”",
    text: "Doença, velhice e os cuidados de fim de vida — entender o que traz conforto agora.",
  },
  {
    title: "“Meu pet já faleceu. Ainda é possível?”",
    text: "Sim. Para quem ficou com saudade, culpa ou algo que não deu tempo de dizer — também há escuta para pets desencarnados.",
  },
];

export const steps: StepItem[] = [
  {
    n: "01",
    icon: Camera,
    title: "Conversamos pelo WhatsApp",
    text: "Você envia uma foto recente do seu animal, o nome dele e o que gostaria de perguntar. A Ítala acolhe o caso, alinha os detalhes e envia a solicitação de pagamento Pix à vista pelo Mercado Pago.",
  },
  {
    n: "02",
    icon: Sparkles,
    title: "Ítala faz a conexão intuitiva",
    text: "Após a confirmação, em um momento de quietude e presença, Ítala se conecta intuitivamente ao seu animal e escuta o que ele tem a comunicar — sensações, imagens e mensagens.",
  },
  {
    n: "03",
    icon: MessageCircle,
    title: "Você recebe a devolutiva acolhedora",
    text: "A devolutiva chega em áudio e/ou texto, com calma e cuidado. Depois, vocês conversam sobre o que veio e o que faz sentido para a rotina de vocês.",
  },
];

export const services: ServiceItem[] = [
  {
    icon: Sun,
    badge: "",
    title: "Sessão de Comunicação Intuitiva",
    text: "Uma escuta completa para entender comportamento, emoções e necessidades do seu animal — e fortalecer o vínculo entre vocês.",
    items: [
      "Foto + suas perguntas",
      "Devolutiva em áudio/texto",
      "Conversa após a sessão",
    ],
  },
  {
    icon: Leaf,
    badge: "",
    title: "Acompanhamento em Transições",
    text: "Para momentos de mudança: adoção, chegada de um bebê ou de outro pet, mudança de casa, envelhecimento.",
    items: [
      "Escuta antes e depois da mudança",
      "Orientações de acolhimento",
      "Ritmo respeitado do animal",
    ],
  },
  {
    icon: Moon,
    badge: "Para quem partiu 🌙",
    title: "Comunicação com Pets Desencarnados",
    text: "Para tutores que perderam seu animal e ficaram com perguntas, culpa, saudade ou vontade de se despedir. Uma escuta delicada em busca de conforto, gratidão e fechamento afetivo.",
    items: [
      "Foto e nome do pet que partiu",
      "O que você quer dizer ou perguntar",
      "Mensagem de conforto para guardar",
    ],
  },
  {
    icon: Orbit,
    badge: "Cuidado energético ✨",
    title: "Radiestesia Terapêutica Animal",
    text: "Com o pêndulo e gráficos radiestésicos, a Ítala lê — em linguagem simples, sem mistério — onde pode haver desequilíbrios energéticos e emocionais no animal e no ambiente onde ele vive, indicando caminhos de harmonização. Não é diagnóstico médico e não substitui o veterinário.",
    items: [
      "Leitura do animal e do ambiente",
      "Indicação de harmonização energética",
      "Explicado em linguagem simples",
    ],
  },
  {
    icon: Heart,
    badge: "",
    title: "Sessão Combinada",
    text: REIKI_ATIVO
      ? "Escuta intuitiva e cuidado energético juntos: entender o que o seu animal sente e, ao mesmo tempo, cuidar do equilíbrio dele com Reiki e/ou Radiestesia. Para quem quer olhar o todo — emoção, energia e vínculo."
      : "Escuta intuitiva e cuidado energético juntos: entender o que o seu animal sente e, ao mesmo tempo, cuidar do equilíbrio dele com Radiestesia Terapêutica. Para quem quer olhar o todo — emoção, energia e vínculo.",
    items: [
      REIKI_ATIVO
        ? "Comunicação + Reiki e/ou Radiestesia"
        : "Comunicação + Radiestesia Terapêutica",
      "Um olhar completo para o seu animal",
      "Combinado caso a caso, no seu ritmo",
    ],
  },
];

export const seek: SeekItem[] = [
  {
    title: "Clareza",
    text: "Entender o que está por trás de um comportamento, em vez de apenas reagir a ele.",
  },
  {
    title: "Acolhimento",
    text: "Ser ouvido também como tutor — porque quem cuida também sente, duvida e se preocupa.",
  },
  {
    title: "Vínculo",
    text: "Olhar para o animal como um ser que sente e se comunica, e aprofundar essa relação.",
  },
];
