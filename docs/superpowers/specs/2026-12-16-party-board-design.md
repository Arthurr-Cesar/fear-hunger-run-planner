# Seção Party: redesenho (layout C)

Data: 2026-12-16. Status: aprovado pelo usuário.

## Intenção e por quê

A seção Party da tela de run fica apertada e confusa mesmo com poucas pessoas. Cada pessoa é um cartão com uma fileira de 6 ou 7 botões de destino, e a coluna "Lost" mistura moonscorched, morto e sacrificado. No meio de uma run, o usuário quer achar rápido quem está vivo, quem virou moonscorched e quem morreu.

## Objetivos

- Mostrar vivos, moonscorched e mortos como grupos separados e fáceis de achar.
- Menos botões visíveis ao mesmo tempo; os botões de uma pessoa só aparecem quando ela é aberta.
- Funcionar bem no celular.

## Não-objetivos

- Não mudar o que fica salvo: estados, nomes e dados continuam iguais (runs em andamento não podem quebrar).
- Não mexer na tela mini, no histórico, nem na seção "Not met yet".
- Não mudar regras de quais destinos cada pessoa pode ter (continua a lógica atual de destinos válidos).

## Anti-objetivo

Qualquer mudança que exija migrar ou reinterpretar uma run salva.

## Abordagens consideradas

Existe um jeito sensato de construir: só mudar como a lista é desenhada, mantendo a lógica de destinos e o formato salvo. Mudar o formato salvo foi descartado por quebrar runs em andamento. Para abrir os botões de um rosto, o painel embaixo da faixa foi escolhido em vez de um balão flutuante: funciona melhor no celular e não tapa outros rostos (escolha minha, não discutida em detalhe com o usuário). O usuário escolheu o layout C entre três mockups (A lista compacta, B três colunas, C vagas grandes + faixas).

## Design

- **Vagas do grupo:** os até 3 com você ficam em cartões completos com os botões de destino (Train, Bop, Sacrificed, Moonscorched, Died, Clear), organizados em duas linhas. Vaga livre continua como "Empty slot".
- **Faixas abaixo, nesta ordem (Termina):**
  1. Alive, not with you: quem está no trem ou no Bop; o lugar aparece escrito embaixo do rosto.
  2. Moonscorched.
  3. Dead: inclui quem foi sacrificado; o motivo (Died ou Sacrificed) aparece escrito embaixo do rosto.
  Faixa sem ninguém some (sem "Nobody.").
- **Fase 1 (Fear & Hunger):** faixas "Left behind", "Ritual circle" (sacrificados e casados) e "Dead". Moonscorched só existe em Termina.
- **Rosto numa faixa:** clicar abre os botões de destino dele num painel logo abaixo da faixa; clicar de novo, ou escolher um destino, fecha. Qual pessoa está aberta é só estado visual e não é salvo.
- Os objetivos ("Goal: ...") continuam aparecendo (nos cartões do grupo e no rosto aberto).
- Visual dos estados: moonscorched mantém o retrato de monstro e a borda vermelha; morto mantém o rosto riscado e escurecido; sacrificado mantém o tom avermelhado já existente.
- **Mobile:** vagas do grupo empilhadas, rostos das faixas em grade que quebra linha, painel aberto ocupa a largura toda.
- Textos novos (Alive, not with you, Dead) entram na tabela de tradução português/inglês.

## Fica a cargo de quem for construir

Tamanhos exatos dos rostos e do espaçamento, nome interno das classes de estilo, e como organizar o código da seção (a função que monta a Party e a que monta o cartão da pessoa). Conferir no navegador com tema claro, escuro e 390px de largura.
