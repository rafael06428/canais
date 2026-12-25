# Escrituras Iluminadas em 3D (decisão do dono, 25/12/2026)

Todos os episódios a partir de 26/12/2026 são em **animação 3D**, não mais em iluminura desenhada em código.
Modelo aprovado: o teste "O nascimento de Jesus em 3D" (https://youtu.be/1NL3j9NLW7k), fonte em `testes/natal3d/`
(story.json, montar_pro.py, cortes.py) e nota do projeto "claude/modelo-evangelho-3d.md". O AGENT.md continua valendo
para tema (passo 1), publicação (passo 6) e salvar/relatar (passo 7); os passos 2–5 abaixo substituem os dele.

## 2. Roteiro
- Capítulo fiel ao texto bíblico, 70–95 s. Escreva `films/<slug>/story.json` como `testes/natal3d/story.json`: 6–8 cenas
  `{say, mov, fala?}`; `say` = narração pt-BR (números por extenso), `mov` = descrição da cena em inglês para o vídeo 3D
  (ação contínua, câmera, luz), `fala` = fala bíblica dita pelo próprio personagem em cena (pt-BR, emoção entre parênteses).
- Gancho nos 3 primeiros segundos; final com a frase que ecoa e o título do capítulo.

## 3. Personagens e clipes (Canva, conector já ligado à tarefa)
- Fichas fixas dos personagens: gere uma imagem 3D de cada personagem principal no Canva (`generate-image`, estilo 3D Pixar,
  roupa e cores fixas; herói com túnica vermelha) e use-as como `presenter` / `presenter_2` em todos os clipes do episódio.
- Clipes: Canva `create-video` (guia `generic`, `style: 3d-render`, 15 s, 16:9). Espere ~3–5 min entre clipes (cota grátis);
  acompanhe com `get-video-generation-status`. Fala em cena: `audio.mode: on-camera`, pt-BR; no máximo 3 palavras por segundo,
  última fala termina 3 s antes do fim, ≤ 40 palavras por clipe. Clipes só de narração: sem fala.
- Olhe um quadro de cada clipe: refaça (uma vez) se trocar de dia/noite, duplicar personagem ou mudar muito a roupa/rosto.

## 4. Montagem (copie e adapte `testes/natal3d/montar_pro.py`)
- Lista de cortes (EDL): corte as "reações" paradas do fim de cada clipe; no máximo ~1,5 s sem voz (salvo ação forte).
- Narrador: voz do canal (edge-tts `pt-BR-AntonioNeural`, +8%, -4Hz, `kit/gen_voice.py`) só nas lacunas: nunca por cima
  nem logo antes de um personagem. Quando a Bíblia cita uma fala, o personagem fala e já faz a ação (sem "e disse:").
- Vozes dos personagens separadas da música do Canva com Spleeter (2stems); uma trilha orquestral única para o filme todo
  (amostras VSCO2/VCSL do Lemo-Opuscar); ambiente contínuo (vento, fogo, passos, água); cor unificada, grão fino, vinheta leve.
- Legendas queimadas: branca para o narrador, amarela para as falas. Loudnorm -14 LUFS, TP -1,2.

## 5. Vertical (Short)
- Recorte 9:16 do filme horizontal como `testes/natal3d/cortes.py` (1080×1920, legendas reposicionadas, título no topo nos
  primeiros 2,6 s), o episódio inteiro ou o trecho mais forte (≤ 60 s).
- Confira quadros dos dois arquivos finais (sem preto, legenda fora dos rostos).

## Publicação: diferenças
- Descrição: troque a linha do código por `🎬 Animação 3D feita com ajuda de inteligência artificial` e
  `🎙️ Narração e vozes sintéticas em português`. Conteúdo alterado/sintético = Sim (como sempre).
- Arquivos no branch `biblia` em `<slug>/` como antes; fonte (story.json, EDL, scripts, fichas) em `biblia/<slug>/`.

## Se o Canva bloquear (cota, erro em 2 tentativas)
Não volte para a iluminura: avise o dono (push em português) com o que ficou pronto e pare.
