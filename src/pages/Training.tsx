import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { BookOpen, PlayCircle, Headphones, Shield, X, GraduationCap, Brain, Sparkles, ChevronRight, ChevronLeft, Clock, Download, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';
import { useAppStore } from '@/store/useAppStore';
import { translations } from '@/i18n/translations';

interface Module {
  title: string;
  duration: string;
  content: string;
}

interface ContentItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: 'course' | 'meditation' | 'exercise' | 'technique';
  modulesCount?: number;
  content?: string;
  courseModules?: Module[];
}

const getTrainingContent = (t: any): ContentItem[] => [
  {
    id: 'c1',
    title: t.course1Title || 'Regulação Emocional: O Guia Completo',
    description: t.course1Desc || 'Domine suas emoções com ciência e prática. Um curso estruturado para entender o que você sente.',
    duration: t.course6Lessons || 'Curso • 6 Aulas',
    category: 'course',
    modulesCount: 6,
    courseModules: [
      {
        title: t.course1Module1Title || 'Aula 1: A Natureza das Emoções',
        duration: '5 min',
        content: t.course1Module1Content || `**O que são emoções?**

Emoções não são inimigas. Elas são mensageiros químicos (neuropeptídeos) que duram cerca de 90 segundos na corrente sanguínea. O que persiste além disso é geralmente alimentado por nossos pensamentos (ruminação).

**O Ciclo dos 90 Segundos**
A neurocientista Jill Bolte Taylor descobriu que a reação fisiológica da raiva, por exemplo, dura apenas 90 segundos. Se você continua com raiva depois disso, é porque você escolheu (consciente ou inconscientemente) repensar o pensamento que ativou a raiva.

**Exercício Prático**
Da próxima vez que sentir uma emoção forte:
1. Pare e não reaja imediatamente.
2. Cronometre ou conte mentalmente.
3. Observe a sensação física pura (calor, aperto, batimento cardíaco) sem julgar.
4. Espere a onda passar.`
      },
      {
        title: t.course1Module2Title || 'Aula 2: A Janela de Tolerância',
        duration: '7 min',
        content: t.course1Module2Content || `**Entendendo sua Zona de Regulação**

Imagine uma zona onde você consegue lidar com o estresse de forma eficaz. Essa é sua Janela de Tolerância.

**Hiperativação (Acima da Janela)**
- Sintomas: Ansiedade, raiva, agitação, pensamentos acelerados.
- O que fazer: Técnicas de "Down-regulation" (respiração lenta, água fria no rosto).

**Hipoativação (Abaixo da Janela)**
- Sintomas: Apatia, desconexão, depressão, "congelamento".
- O que fazer: Técnicas de "Up-regulation" (movimento, música agitada, respiração rápida).

**Objetivo**
Reconhecer quando você está saindo da janela e usar a técnica oposta para voltar ao equilíbrio.`
      },
      {
        title: t.course1Module3Title || 'Aula 3: Nomear para Domar',
        duration: '4 min',
        content: t.course1Module3Content || `**O Poder da Linguagem**

Estudos de neuroimagem mostram que simplesmente nomear uma emoção ("Estou sentindo raiva") reduz a atividade na amígdala (centro do medo) e ativa o córtex pré-frontal (centro lógico).

**Como fazer:**
Não diga "Eu SOU ansioso". Isso define sua identidade.
Diga "Eu ESTOU sentindo ansiedade". Isso define um estado passageiro.

**Prática Diária**
Use o diário de emoções deste app diariamente para praticar essa habilidade. Quanto mais específico você for (ex: "frustrado" em vez de "mal"), melhor.`
      },
      {
        title: t.course1Module4Title || 'Aula 4: A Técnica RAIN',
        duration: '6 min',
        content: t.course1Module4Content || `**Uma abordagem de Mindfulness para emoções difíceis**

**R - Reconhecer**
O que está acontecendo agora? Dê um nome. "Ah, isso é medo".

**A - Aceitar**
Permita que a experiência esteja ali. Não lute contra ela. "Tudo bem sentir isso agora".

**I - Investigar**
Com gentileza, pergunte: Onde sinto isso no corpo? O que essa emoção precisa de mim? (Atenção? Descanso? Limite?)

**N - Não se identificar**
Você não é a emoção. Você é o céu onde a nuvem (emoção) passa. A nuvem é temporária, o céu é permanente.`
      },
      {
        title: t.course1Module5Title || 'Aula 5: Autocompaixão Radical',
        duration: '5 min',
        content: t.course1Module5Content || `**Seja seu próprio melhor amigo**

A autocrítica ativa o sistema de ameaça do cérebro, aumentando o cortisol e a adrenalina. A autocompaixão libera ocitocina, o hormônio da segurança e do vínculo.

**Mito:** "Se eu for gentil comigo, vou ficar preguiçoso."
**Verdade:** A autocompaixão aumenta a motivação e a resiliência após falhas.

**Exercício:**
Quando cometer um erro, imagine o que diria a um amigo querido na mesma situação. Agora, diga isso a si mesmo.`
      },
      {
        title: t.course1Module6Title || 'Aula 6: Plano de Segurança Emocional',
        duration: '8 min',
        content: t.course1Module6Content || `**Prepare-se antes da tempestade**

Quando estamos em crise, nosso córtex pré-frontal (lógica) "desliga". Por isso, precisamos de um plano escrito previamente.

**Crie sua lista de 3 coisas:**
1. **Pessoas:** Quem eu posso ligar? (Amigo, terapeuta, linha de apoio).
2. **Sensorial:** O que me acalma? (Banho quente, segurar gelo, cheiro de lavanda, abraçar um pet).
3. **Lugar:** Onde me sinto seguro? (Meu quarto, um parque, ou um "lugar seguro mental" visualizado).

**Tarefa:** Escreva esse plano hoje e deixe acessível.`
      }
    ]
  },
  {
    id: 'c2',
    title: t.course2Title || 'Ansiedade Social: Primeiros Passos',
    description: t.course2Desc || 'Estratégias para lidar com o medo de julgamento e interações sociais.',
    duration: t.course4Lessons || 'Curso • 4 Aulas',
    category: 'course',
    modulesCount: 4,
    courseModules: [
      {
        title: t.course2Module1Title || 'Aula 1: O Holofote Imaginário',
        duration: '5 min',
        content: t.course2Module1Content || `**O Efeito Holofote**

Temos a tendência biológica de achar que todos estão nos observando e julgando cada movimento nosso. Na realidade, a maioria das pessoas está preocupada demais consigo mesma e com suas próprias inseguranças.

**Desafio da semana:**
Observe as pessoas ao redor em um lugar público. Quantas estão realmente olhando para você? Você vai perceber que quase ninguém está.`
      },
      {
        title: t.course2Module2Title || 'Aula 2: Pensamentos Catastróficos',
        duration: '6 min',
        content: t.course2Module2Content || `**O ciclo do "E se?"**

A ansiedade adora criar cenários de desastre. "E se eu gaguejar?", "E se rirem de mim?".

**A Técnica do "E daí?"**
Responda ao "E se?" com "E daí?".
- "E se eu gaguejar?" -> "E daí? Eu respiro e continuo. Gaguejar é humano."
- "E se não gostarem de mim?" -> "E daí? Eu não gosto de todo mundo também. É impossível agradar a todos."

A perfeição é inatingível e, ironicamente, afasta as pessoas. A vulnerabilidade conecta.`
      },
      {
        title: t.course2Module3Title || 'Aula 3: Exposição Gradual',
        duration: '8 min',
        content: t.course2Module3Content || `**A única saída é através**

Evitar situações sociais alivia a ansiedade no curto prazo, mas a aumenta no longo prazo. Para vencer o medo, precisamos enfrentá-lo em doses pequenas e controladas.

**Escada de Exposição:**
1. Perguntar as horas a um estranho (Baixa ansiedade).
2. Fazer um elogio sincero a um colega (Média ansiedade).
3. Iniciar uma conversa em um grupo (Alta ansiedade).

Comece pelo degrau mais baixo hoje.`
      },
      {
        title: t.course2Module4Title || 'Aula 4: Foco Externo',
        duration: '5 min',
        content: t.course2Module4Content || `**Saindo da sua cabeça**

Na ansiedade social, nosso foco vai para dentro (monitoramento interno): "Meu coração está batendo forte", "Minha voz está tremendo". Isso só aumenta a ansiedade.

**A Técnica:**
Vire o holofote para fora.
- Observe a cor da roupa da pessoa com quem fala.
- Ouça o tom de voz dela.
- Note os detalhes do ambiente.

Quando você se interessa genuinamente pelo outro ou pelo ambiente, a autoconsciência dolorosa diminui.`
      }
    ]
  },
  {
    id: 'c3',
    title: t.course3Title || 'Mindfulness para Iniciantes (MBSR)',
    description: t.course3Desc || 'Aprenda a viver no momento presente e reduza o estresse com técnicas comprovadas do MBSR (Mindfulness-Based Stress Reduction).',
    duration: t.course4Lessons || 'Curso • 4 Aulas',
    category: 'course',
    modulesCount: 4,
    courseModules: [
      {
        title: t.course3Module1Title || 'Aula 1: O que é Mindfulness?',
        duration: '6 min',
        content: t.course3Module1Content || `**Definição**
Jon Kabat-Zinn define Mindfulness como: "A consciência que surge ao prestar atenção, de propósito, no momento presente, e sem julgamento."

**Piloto Automático vs. Consciência**
Passamos 47% do nosso tempo acordado pensando em algo diferente do que estamos fazendo (Harvard Study). Isso é o "piloto automático". Mindfulness é o antídoto: é "acordar" para a sua vida enquanto ela acontece.

**Prática da Semana**
Escolha uma atividade rotineira (escovar os dentes, tomar banho) e faça com total atenção às sensações, cheiros e sons, sem se perder em pensamentos.`
      },
      {
        title: t.course3Module2Title || 'Aula 2: A Respiração como Âncora',
        duration: '8 min',
        content: t.course3Module2Content || `**Por que a respiração?**
A respiração está sempre com você e sempre acontece no "agora". Você não pode respirar no passado nem no futuro.

**A Prática**
Não tente controlar a respiração. Apenas observe-a.
Quando sua mente divagar (e ela vai!), note onde ela foi e, gentilmente, traga a atenção de volta para a respiração.

**O segredo**
O momento de "sucesso" na meditação não é ficar com a mente vazia. É o momento em que você PERCEBE que distraiu e volta. Isso é o "bíceps" da atenção sendo fortalecido.`
      },
      {
        title: t.course3Module3Title || 'Aula 3: Mindfulness nas Atividades',
        duration: '5 min',
        content: t.course3Module3Content || `**Não precisa sentar em lótus**
Você pode praticar Mindfulness em qualquer lugar.

**Caminhada Consciente**
Ao andar, sinta o contato dos pés com o chão. Note o movimento das pernas. Sinta o ar no rosto.

**Comer com Atenção Plena (Mindful Eating)**
Desligue a TV e o celular. Olhe para a comida. Sinta o cheiro. Mastigue devagar, notando a textura e a mudança de sabor. Isso melhora a digestão e a relação com a comida.`
      },
      {
        title: t.course3Module4Title || 'Aula 4: Lidando com Pensamentos Difíceis',
        duration: '7 min',
        content: t.course3Module4Content || `**Você não é seus pensamentos**
Em Mindfulness, aprendemos a observar os pensamentos como eventos mentais, não como fatos.

**Metáfora das Nuvens**
Imagine que sua mente é o céu azul e seus pensamentos são nuvens. Algumas são brancas e fofas, outras são escuras e tempestuosas. Mas o céu (você) não é afetado pelas nuvens. Ele apenas as contém.

**Técnica:**
Quando surgir um pensamento difícil, diga mentalmente: "Estou tendo o pensamento de que..." em vez de "Eu sou...". Isso cria distanciamento.`
      }
    ]
  },
  {
    id: 'c4',
    title: t.course4Title || 'Vencendo a Insônia (TCC-I)',
    description: t.course4Desc || 'Recupere seu sono natural usando técnicas padrão-ouro da Terapia Cognitivo-Comportamental para Insônia.',
    duration: t.course4Lessons || 'Curso • 4 Aulas',
    category: 'course',
    modulesCount: 4,
    courseModules: [
      {
        title: t.course4Module1Title || 'Aula 1: A Ciência do Sono',
        duration: '6 min',
        content: t.course4Module1Content || `**Como o sono funciona?**
Dois processos regulam o sono:
1. **Ritmo Circadiano:** Seu relógio biológico interno, regulado pela luz.
2. **Pressão do Sono (Adenosina):** Substância que acumula no cérebro quanto mais tempo ficamos acordados.

**O erro comum**
Tentar "compensar" sono perdido dormindo até tarde no fim de semana ou cochilando. Isso "rouba" a pressão do sono da noite seguinte, perpetuando a insônia.`
      },
      {
        title: t.course4Module2Title || 'Aula 2: Higiene do Sono Real',
        duration: '5 min',
        content: t.course4Module2Content || `**O que realmente importa?**
Muitas dicas de higiene do sono são mitos. Aqui está o que a ciência diz:

1. **Luz:** Exponha-se à luz solar logo pela manhã (ajusta o relógio). Evite luz azul (celulares) 1-2h antes de dormir (suprime a melatonina).
2. **Temperatura:** O corpo precisa esfriar para dormir. Mantenha o quarto fresco.
3. **Cafeína:** Tem meia-vida de 6 horas. Um café às 16h ainda está 50% no seu sistema às 22h. Corte após o almoço.`
      },
      {
        title: t.course4Module3Title || 'Aula 3: Controle de Estímulos',
        duration: '7 min',
        content: t.course4Module3Content || `**A regra de ouro da TCC-I**
Seu cérebro associou a cama a "ficar acordado, preocupado e frustrado". Precisamos quebrar essa associação.

**A Técnica:**
1. Use a cama APENAS para dormir e sexo. Nada de TV, celular ou leitura.
2. A regra dos 20 minutos: Se não dormir em cerca de 20 minutos (estimados), LEVANTE-SE.
3. Vá para outro cômodo, faça algo chato com pouca luz.
4. Só volte para a cama quando estiver com muito sono (olhos pesando).

Isso ensina ao cérebro: Cama = Sono Rápido.`
      },
      {
        title: t.course4Module4Title || 'Aula 4: Desacelerando a Mente',
        duration: '5 min',
        content: t.course4Module4Content || `**O cérebro não tem botão de desligar**
Ele precisa de uma "rampa de desaceleração".

**Técnica do "Brain Dump" (Despejo Mental)**
Muitas vezes não dormimos porque estamos tentando "segurar" lembretes para amanhã.
1. 2 horas antes de dormir, pegue um papel.
2. Escreva tudo que te preocupa ou que precisa fazer amanhã.
3. Diga a si mesmo: "Está anotado. Não preciso resolver isso agora."

Isso libera a memória de trabalho e reduz a ruminação noturna.`
      }
    ]
  },
  {
    id: 'c5',
    title: t.course5Title || 'Resiliência e Psicologia Positiva',
    description: t.course5Desc || 'Fortaleça sua capacidade de superar adversidades usando a ciência da felicidade e do florescimento humano.',
    duration: t.course4Lessons || 'Curso • 4 Aulas',
    category: 'course',
    modulesCount: 4,
    courseModules: [
      {
        title: t.course5Module1Title || 'Aula 1: O Viés da Negatividade',
        duration: '6 min',
        content: t.course5Module1Content || `**Por que focamos no ruim?**
Evolutivamente, era mais importante notar um tigre (ameaça) do que um pôr do sol (beleza). Nosso cérebro é "velcro para o negativo e teflon para o positivo" (Rick Hanson).

**Neuroplasticidade**
Podemos "recabeamento" o cérebro para a felicidade. Não é ignorar o ruim, é treinar ver o bom também.

**Prática:**
Durante o dia, quando algo bom acontecer (um café gostoso, um elogio), pare por 10 segundos e realmente SINTA isso. Isso ajuda a consolidar a memória positiva.`
      },
      {
        title: t.course5Module2Title || 'Aula 2: A Prática da Gratidão',
        duration: '5 min',
        content: t.course5Module2Content || `**Mais que "pensamento positivo"**
Estudos mostram que a gratidão reduz depressão e melhora o sono.

**Exercício: 3 Coisas Boas**
Toda noite, escreva 3 coisas que correram bem hoje e POR QUE correram bem.
Ex: "Falei com minha mãe" -> "Porque reservei um tempo para ligar".

Isso treina seu cérebro a escanear o dia procurando o positivo, mudando seu filtro de percepção.`
      },
      {
        title: t.course5Module3Title || 'Aula 3: Forças de Caráter',
        duration: '7 min',
        content: t.course5Module3Content || `**O que há de certo em você?**
A psicologia tradicional foca no que está errado (doenças). A Psicologia Positiva foca nas Forças de Caráter (coragem, humanidade, justiça, sabedoria...).

**Identifique suas Forças**
Pense em um momento em que você foi a "melhor versão de si mesmo". Que qualidades você usou?

**Uso Intencional**
Escolha uma força (ex: curiosidade) e use-a de uma forma nova hoje. Pessoas que usam suas forças diariamente são significativamente mais felizes.`
      },
      {
        title: t.course5Module4Title || 'Aula 4: Crescimento Pós-Traumático',
        duration: '6 min',
        content: t.course5Module4Content || `**O que não nos mata...**
Nietzsche estava parcialmente certo. Trauma causa dor, mas também pode levar a um crescimento profundo.

**5 Áreas de Crescimento:**
1. Apreciação da vida.
2. Relacionamentos mais profundos.
3. Força pessoal ("sou mais forte do que pensava").
4. Novas possibilidades/caminhos.
5. Desenvolvimento espiritual.

**Reflexão:**
Pense em uma dificuldade passada. O que você aprendeu sobre si mesmo que não saberia de outra forma?`
      }
    ]
  },
  {
    id: 'm1',
    title: t.meditation1Title || 'Escaneamento Corporal (Body Scan)',
    description: t.meditation1Desc || 'Técnica de relaxamento profundo para dormir melhor ou reduzir tensão.',
    duration: t.meditation10Min || 'Meditação • 10 min',
    category: 'meditation',
    content: t.meditation1Content || '1. Deite-se confortavelmente.\n2. Feche os olhos e respire fundo três vezes.\n3. Leve sua atenção para os dedos do pé esquerdo. Sinta se há tensão, calor ou frio.\n4. Imagine uma luz suave relaxando essa área.\n5. Suba lentamente para o tornozelo, panturrilha, joelho...\n6. Continue subindo até o topo da cabeça.\n7. Sinta seu corpo inteiro pesado e relaxado.'
  },
  {
    id: 'm2',
    title: t.meditation2Title || 'Meditação da Montanha',
    description: t.meditation2Desc || 'Desenvolva estabilidade e força interior diante das tempestades da vida.',
    duration: t.meditation5Min || 'Meditação • 5 min',
    category: 'meditation',
    content: t.meditation2Content || 'Sente-se com a coluna reta. Visualize uma montanha majestosa. Note sua base sólida, suas encostas, seu pico. Estações mudam, tempestades vêm e vão, mas a montanha permanece imóvel. Seja a montanha. Deixe que pensamentos e emoções sejam apenas o clima passando ao redor da sua solidez.'
  },
  {
    id: 't1',
    title: t.technique1Title || 'Técnica 5-4-3-2-1 (Grounding)',
    description: t.technique1Desc || 'O método mais eficaz para interromper crises de ansiedade e pânico.',
    duration: t.technique2Min || 'Técnica • 2 min',
    category: 'technique',
    content: t.technique1Content || 'Use seus sentidos para voltar ao momento presente:\n\n👀 5 coisas que você vê (ex: a cor da parede, um objeto, a luz).\n✋ 4 coisas que você pode tocar (ex: o tecido da calça, a mesa, seu próprio braço).\n👂 3 coisas que você ouve (ex: ar condicionado, carros, sua respiração).\n👃 2 coisas que você pode cheirar (ou gosta de cheirar).\n👅 1 coisa que você pode saborear (ou uma emoção boa que sente).'
  },
  {
    id: 't2',
    title: t.technique2Title || 'Respiração Diafragmática',
    description: t.technique2Desc || 'Ative seu nervo vago para "desligar" a resposta de luta ou fuga.',
    duration: t.technique3Min || 'Técnica • 3 min',
    category: 'technique',
    content: t.technique2Content || '1. Coloque uma mão no peito e outra na barriga.\n2. Inspire pelo nariz contando até 4. Sinta APENAS a mão da barriga subir.\n3. Segure por 2 segundos.\n4. Expire pela boca fazendo bico (como soprar uma vela) contando até 6.\n5. Repita por 2 minutos. A exalação longa é o segredo para acalmar o coração.'
  },
  {
    id: 'e1',
    title: t.exercise1Title || 'Alongamento de Pescoço e Ombros',
    description: t.exercise1Desc || 'Libere a tensão física que a ansiedade acumula no trapézio.',
    duration: t.exercise3Min || 'Exercício • 3 min',
    category: 'exercise',
    content: t.exercise1Content || '1. Sente-se ereto.\n2. Leve a orelha direita em direção ao ombro direito. (Não levante o ombro!).\n3. Estenda o braço esquerdo para baixo e para o lado para intensificar.\n4. Segure por 30 segundos respirando fundo.\n5. Repita do outro lado.\n6. Gire os ombros para trás 10 vezes lentamente.'
  }
];

const Training: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null);
  const [activeModuleIndex, setActiveModuleIndex] = useState<number | null>(null);
  const { name, completedCourses, completedLessons, completeLesson, completeCourse, language } = useAppStore();
  const t = translations[language];

  const handleCloseModal = () => {
    setSelectedItem(null);
    setActiveModuleIndex(null);
  };

  const handleModuleClick = (index: number) => {
    setActiveModuleIndex(index);
  };

  const handleBackToModules = () => {
    setActiveModuleIndex(null);
  };

  const generateCertificate = (courseTitle: string) => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    // Background
    doc.setFillColor(250, 250, 249); // stone-50
    doc.rect(0, 0, 297, 210, 'F');

    // Border
    doc.setLineWidth(2);
    doc.setDrawColor(79, 70, 229); // indigo-600
    doc.rect(10, 10, 277, 190);

    // Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(40);
    doc.setTextColor(79, 70, 229); // indigo-600
    doc.text(t.certificateTitle || 'CERTIFICADO DE CONCLUSÃO', 148.5, 50, { align: 'center' });

    // Body
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(20);
    doc.setTextColor(28, 25, 23); // stone-900
    doc.text(t.certificateBody1 || 'Certificamos que', 148.5, 80, { align: 'center' });

    // Name
    doc.setFont('times', 'bolditalic');
    doc.setFontSize(32);
    doc.text(name || (t.student || 'Aluno(a)'), 148.5, 100, { align: 'center' });

    // Course Text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(20);
    doc.text(t.certificateBody2 || 'concluiu com êxito o curso de treinamento mental:', 148.5, 120, { align: 'center' });

    // Course Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.setTextColor(79, 70, 229);
    doc.text(courseTitle, 148.5, 140, { align: 'center' });

    // Date
    const date = new Date().toLocaleDateString(language === 'pt' ? 'pt-BR' : language === 'es' ? 'es-ES' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(16);
    doc.setTextColor(87, 83, 78); // stone-600
    doc.text(`${t.completedOn || 'Concluído em'} ${date}`, 148.5, 170, { align: 'center' });

    // Footer
    doc.setFontSize(12);
    doc.text(t.certificateFooter || 'Código Calma 2.0 - Treinamento Mental & Regulação Emocional', 148.5, 190, { align: 'center' });

    doc.save(`certificado-${courseTitle.toLowerCase().replace(/\s+/g, '-')}.pdf`);
  };

  const activeModule = selectedItem?.courseModules && activeModuleIndex !== null 
    ? selectedItem.courseModules[activeModuleIndex] 
    : null;

  return (
    <div className="space-y-8 pb-32">
      <header className="px-1">
        <h1 className="text-3xl font-bold mb-2 text-foreground">{t.trainingTitle}</h1>
        <p className="text-muted-foreground text-lg">{t.trainingSubtitle}</p>
      </header>

      {/* Featured Courses Section */}
      <section>
        <div className="flex items-center gap-2 mb-4 px-1">
          <GraduationCap className="text-primary" size={24} />
          <h2 className="text-xl font-bold text-foreground">{t.fullCourses}</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {getTrainingContent(t).filter(i => i.category === 'course').map((item) => (
            <Card 
              key={item.id} 
              className="bg-white border-2 border-slate-200 cursor-pointer hover:shadow-lg hover:border-primary/50 transition-all duration-300 group relative overflow-hidden flex flex-col h-auto min-h-[280px]"
              onClick={() => setSelectedItem(item)}
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Brain size={120} className="text-primary" />
              </div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-primary text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider shadow-sm">
                    {item.modulesCount} {t.lessons}
                  </span>
                  <div className="bg-slate-100 p-2 rounded-full">
                    <PlayCircle className="text-primary" size={24} />
                  </div>
                </div>
                
                <h3 className="font-bold text-slate-900 text-2xl mb-3 leading-tight pr-8">
                  {item.title}
                </h3>
                <p className="text-slate-700 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow font-medium">
                  {item.description}
                </p>
                
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600 font-bold">
                  <Sparkles size={14} className="text-primary" />
                  <span>{t.certificateOnCompletion}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick Techniques Section */}
      <section>
        <div className="flex items-center gap-2 mb-4 px-1">
          <Shield className="text-green-600" size={24} />
          <h2 className="text-xl font-bold text-foreground">{t.quickTechniques}</h2>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          {getTrainingContent(t).filter(i => i.category === 'technique' || i.category === 'meditation' || i.category === 'exercise').map((item) => (
            <Card 
              key={item.id} 
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 cursor-pointer hover:bg-slate-50 transition-colors border-l-4 border-l-transparent hover:border-l-primary border border-slate-200 shadow-sm"
              onClick={() => setSelectedItem(item)}
            >
              <div className={`p-4 rounded-2xl w-fit ${
                item.category === 'meditation' ? 'bg-blue-100 text-blue-800' :
                item.category === 'technique' ? 'bg-green-100 text-green-800' :
                'bg-orange-100 text-orange-800'
              }`}>
                {item.category === 'meditation' && <Headphones size={24} />}
                {item.category === 'technique' && <Shield size={24} />}
                {item.category === 'exercise' && <PlayCircle size={24} />}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 text-lg leading-tight">{item.title}</h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md whitespace-nowrap">
                    {item.duration}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Content Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-background w-full max-w-2xl sm:rounded-3xl rounded-t-[2rem] shadow-2xl h-[90vh] sm:h-auto sm:max-h-[85vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex justify-between items-start p-6 border-b border-border bg-muted/20 shrink-0">
                <div className="flex-1 pr-4">
                  {activeModule ? (
                    <button 
                      onClick={handleBackToModules}
                      className="flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-2 transition-colors"
                    >
                      <ChevronLeft size={16} className="mr-1" />
                      {t.backToCourse}
                    </button>
                  ) : (
                    <span className={`text-xs font-bold uppercase tracking-wider mb-2 block w-fit px-2 py-1 rounded-md ${
                       selectedItem.category === 'course' ? 'bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300' : 
                       selectedItem.category === 'meditation' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300' : 
                       'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300'
                    }`}>
                      {selectedItem.category === 'course' ? t.fullCourse : 
                       selectedItem.category === 'meditation' ? t.guidedMeditation : 
                       selectedItem.category === 'technique' ? t.technique : t.exercise}
                    </span>
                  )}
                  
                  <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                    {activeModule ? activeModule.title : selectedItem.title}
                  </h2>
                </div>
                <Button variant="ghost" size="icon" onClick={handleCloseModal} className="rounded-full bg-muted/50 hover:bg-muted shrink-0">
                  <X size={20} />
                </Button>
              </div>

              {/* Modal Content - Scrollable */}
              <div className="overflow-y-auto p-6 space-y-6 flex-1">
                {!activeModule && (
                  <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                    {selectedItem.description}
                  </p>
                )}
                
                {selectedItem.category === 'course' && selectedItem.courseModules ? (
                  activeModule ? (
                    // Lesson View
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Clock size={16} />
                        <span>{t.estimatedDuration} {activeModule.duration}</span>
                      </div>
                      
                      <div className="prose prose-stone dark:prose-invert max-w-none">
                         <div className="whitespace-pre-line leading-loose text-lg text-foreground/90">
                           {activeModule.content}
                         </div>
                      </div>
                    </motion.div>
                  ) : (
                    // Modules List
                    <div className="space-y-4">
                      <h3 className="font-bold text-xl mb-4">{t.courseContent}</h3>
                      {selectedItem.courseModules.map((module, index) => (
                        <motion.div 
                          key={index}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.99 }}
                          className="bg-card border border-border rounded-2xl p-5 shadow-sm cursor-pointer hover:border-primary/50 transition-colors group"
                          onClick={() => handleModuleClick(index)}
                        >
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-4">
                              <span className="bg-primary/10 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                                {index + 1}
                              </span>
                              <div>
                                <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                                  {module.title}
                                </h4>
                                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                  <Clock size={12} /> {module.duration}
                                </p>
                              </div>
                            </div>
                            <ChevronRight className="text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )
                ) : (
                  // Simple Content (Meditation/Technique)
                  <div className="bg-muted/30 p-6 rounded-2xl border border-border">
                    <p className="text-foreground/90 leading-loose whitespace-pre-line text-base sm:text-lg">
                      {selectedItem.content}
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 pb-12 sm:pb-6 border-t border-border bg-background shrink-0">
                {activeModule ? (
                  <div className="flex gap-3">
                     <Button 
                        variant="outline" 
                        className="flex-1 h-12 text-lg" 
                        onClick={handleBackToModules}
                      >
                        {t.back}
                      </Button>
                      <Button 
                        className="flex-1 h-12 text-lg shadow-lg shadow-primary/20" 
                        onClick={() => {
                           // Logic for next module or finish
                           if (selectedItem.courseModules && activeModuleIndex !== null) {
                             // Mark current lesson as complete
                             const lessonId = `${selectedItem.id}-m${activeModuleIndex}`;
                             completeLesson(lessonId, selectedItem.id);

                             if (activeModuleIndex < selectedItem.courseModules.length - 1) {
                               setActiveModuleIndex(activeModuleIndex + 1);
                             } else {
                               handleBackToModules();
                               // Auto-complete course if it's the last module
                               completeCourse(selectedItem.id);
                             }
                           }
                        }}
                      >
                        {selectedItem.courseModules && activeModuleIndex !== null && activeModuleIndex < selectedItem.courseModules.length - 1 
                          ? t.nextLesson 
                          : t.finishLesson}
                      </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {selectedItem.category === 'course' && completedCourses.includes(selectedItem.id) && (
                      <Button 
                        className="w-full h-12 text-lg bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20" 
                        onClick={() => generateCertificate(selectedItem.title)}
                      >
                        <Download className="mr-2" size={20} /> {t.downloadCertificate}
                      </Button>
                    )}
                    <Button 
                      className="w-full h-12 text-lg shadow-lg shadow-primary/20" 
                      size="lg" 
                      onClick={() => {
                        if (selectedItem.category === 'course') {
                           completeCourse(selectedItem.id);
                        }
                        handleCloseModal();
                      }}
                    >
                      {selectedItem.category === 'course' 
                        ? (completedCourses.includes(selectedItem.id) ? t.closeCourse : t.finishCourse)
                        : t.finishActivity}
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Training;
