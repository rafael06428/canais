# Escrituras Iluminadas (@escriturasiluminadasbr, UCOyB2ogAw7RDBAqeA7SqhMQ)

Canal de histórias da Bíblia em português, no estilo Gilded Illumination (iluminura medieval com folha de ouro) da biblioteca
Lemo-Opuscar (github.com/lemomo-ai/lemo-opuscar, MIT). Tudo feito em código: sem GPU, sem imagens de IA, custo US$ 0.

- Voz: Microsoft Edge `pt-BR-AntonioNeural` (edge-tts com `proxy=$HTTPS_PROXY`), rate +8%, pitch -4Hz (`voice/gen_voice.py`).
- Cada episódio fica em `biblia/<slug>/`: index.html, lib.js (do demo do estilo), world.js (o mundo pintado), film.js (linha do tempo),
  warp.js (mapa tempo do filme ↔ tempo das cenas, gerado de voice/warp.json), mix.py (trilha com samples CC0 + foley + voz), build.sh.
  Para renderizar: clonar lemo-opuscar, copiar a pasta para `films/<slug>/`, rodar `setup.sh deps` e `tools/fetch.sh instruments vcsl vsco2ce`.
- Render: `node core/render/video.mjs films/<slug> --fps 30 --workers 2` (~10 min para 72 s). O container tem ffmpeg 6: loudnorm em 2 passos à mão (mux.sh exige ffmpeg 7).
- Arte do canal: `brand/index.html` (`?mode=avatar` / `?mode=banner`).
- Upload: arquivos no branch `biblia` (raw.githubusercontent.com/rafael06428/canais/biblia/...), `ytUpload` de agent/upload.js com
  idioma Português (Brasil) e categoria Educação, no Studio do canal. As legendas automáticas em pt saem publicadas sozinhas.
  O navegador volta para o You Were There POV no fim (o agente diário espera esse canal).
- Ritmo combinado: 3 histórias por semana, versão horizontal + vertical.

Publicados:
- 2026-12-14 Davi e Golias (1 Samuel 17): https://youtu.be/LzTJ7PgQg-4
- 2026-12-14 Moisés e o Mar Vermelho (Êxodo 14): https://youtu.be/wZxb8d6k5x0 · Short https://youtube.com/shorts/bKkI0lrQmNk
- 2026-12-16 Daniel na cova dos leões (Daniel 6): https://youtu.be/IeKZ0z9rOB8 · Short https://youtube.com/shorts/1sA4G2aCjDY (18:00)
- 2026-12-18 Noé e o dilúvio (Gênesis 6–8), v2 com mais planos: https://youtu.be/RRveWD7Mrqo · Short https://youtube.com/shorts/qzzbCjmVpx8 (18:00). A v1 de 17/12 ficou não listada.
- 2026-12-18 Jonas e o grande peixe (Jonas 1–3), 53 planos, mar em corte: https://youtu.be/Uzwd6gq8nxw · Short https://youtube.com/shorts/IPWIGIVN1sY (18:00)
- 2026-12-19 Jesus anda sobre as águas (Mateus 14), 54 planos, passos de folha de ouro na água: https://youtu.be/f_lv8HR6pzI · Short https://youtube.com/shorts/OK8h5JxuggI (18:00)
- 2026-12-20 As muralhas de Jericó (Josué 6), 55 planos, mapa visto de cima com 13 anéis de ouro, muro que cai pedra por pedra: https://youtu.be/ltccvIaluDk · Short https://youtube.com/shorts/DUDtnptdX1I (18:00)
- 2026-12-21 A fornalha ardente (Daniel 3), 45 planos, fornalha aberta com o fogo em folha de ouro, o quarto homem pintado em camadas: https://youtu.be/AKhxuCYe5rc · Short https://youtube.com/shorts/a4lppoe7BCk (18:00)
- 2026-12-22 O filho pródigo (Lucas 15:11–24), 41 planos, uma estrada em narração contínua, moedas da herança e o anel de ouro, o abraço acende as flores de ouro: https://youtu.be/NSMbVqLr3SM · Short https://youtube.com/shorts/D0crmGUD3vE (18:00)
- 2026-12-24 O nascimento de Jesus (Lucas 2:1–19), feito em 23/12 e publicado na véspera de Natal: https://youtu.be/ThuEOD5vyNA · Short https://youtube.com/shorts/sWw-ytda3B4 (18:00)
- 2026-12-24 TESTE 3D: O nascimento de Jesus em 3D (Canva, personagens falando): https://youtu.be/1NL3j9NLW7k · cortes https://youtube.com/shorts/Leq5nZsD7iw (25/12 12:00) e https://youtube.com/shorts/nm-TUQv0IMY (25/12 19:00)
- 2026-12-25 Elias e os profetas de Baal (1 Reis 18:20–39), 44 planos, dois altares no Carmelo, o céu se abre e o fogo cai sobre as 12 pedras: https://youtu.be/fMmC9zGh-a8 · Short https://youtube.com/shorts/WmSzaGBwIfw (18:00)
- 2026-12-26 Sansão e Dalila (Juízes 16), primeiro episódio em animação 3D (Canva H3 Max, 8 clipes, personagens falando): https://youtu.be/8yEtUaQbSzM · Short https://youtube.com/shorts/Lb8MOFm1ybQ (18:00)
- 2026-12-27 A sarça ardente (Êxodo 3), 3D (Canva H3 Max, 9 clipes; Deus só como voz do fogo, Moisés fala em cena): https://youtu.be/VmN1fmsHOb8 · Short https://youtube.com/shorts/x707IvEYQmQ (18:00)

Agente: tarefa agendada "Escrituras Iluminadas: 3 histórias por semana" (todo dia 10:29), instruções em biblia/AGENT.md.
