# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Principal: diretor ou head de criação de agência de Brasília avaliando um redator publicitário júnior, com pouco tempo e muitas abas abertas. Ele recebe o link por indicação ou candidatura e decide em poucos minutos se chama para conversar.
Secundários: quem recebe um link de porta específica (social media, direção de arte / design, edição de vídeo, storymaker) para vagas dessas áreas.

## Product Purpose
Portfólio de Caio Vinícios, publicitário formado pela UnB, em Brasília. A casa (/) apresenta o redator. As outras faces vivem em portas próprias com link direto (/social, /design, /video, /storymaker) e aparecem na casa só como bônus. Sucesso: o avaliador lembra de uma frase dele depois de fechar a aba e chama para entrevista.

## Positioning
Redator que também desenha, edita e filma, e escreve sabendo o que vai acontecer com o texto depois. O sinal ≠ (diferente) é a marca pessoal dele.

## Operating Context
O link vai por WhatsApp, e-mail e candidatura. Abre muito no celular. Cada vaga recebe o link da porta certa.
Deploy: Vercel, branch redesign-v2, publicado à mão (ver skill portfolio-caio).

## Capabilities and Constraints
Vite + React + TypeScript + Tailwind + framer-motion. Cases de redação em src/data/cases.ts (a lista vai mudar: entram e saem cases, ele ainda vai dizer quais). Páginas de case em /trabalhos/:slug. Portas existentes: /social, /design, /video, /storymaker, /sobre, /curriculo.

## Brand Commitments
- Nome: Caio Vinícios.
- Sinal ≠ como marca.
- Frase que fica: "Escrevo pra ficar na cabeça."
- Voz: humor com punch de comédia, como no currículo dele; primeira pessoa, frase curta, sem jargão de agência.
- Nunca usar "num/numa", travessão ou antítese de molde no texto.

## Evidence on Hand
Cases reais em src/data/cases.ts (Mirá, Monte sua colinha, Patifaria, CO em 1 minuto, Tule, Padaria das Famílias, Saving Our Planet, A Cruz), com rótulo honesto de veiculado, escola ou especulativo. Fotos dele em src/assets (hero-photo, about-photo). Não inventar prêmio, número, cliente ou depoimento.

## Product Principles
1. O texto dele é a prova: cada tela mostra uma frase dele, não uma descrição dele.
2. Pouca informação por tela; o scroll conta a história.
3. Redação é a casa; as outras faces são bônus, nunca concorrentes.
4. Honestidade de origem: todo case diz se foi para a rua, para a escola ou para a gaveta.
5. Divertido de navegar sem esconder o trabalho.
