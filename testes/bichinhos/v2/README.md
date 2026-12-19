# Bichinhos v2: pipeline barato (testado em 19/12/2026)
- Imagens: FLUX.2 klein na GPU (8 imagens em ~2 min, ~US$ 0,03) com o mesmo bichinho descrito igual em todo prompt e seed fixa (personagem consistente).
- Movimento: `tools/parallax.py` no CPU (profundidade MiDaS + parallax 2.5D + zoom + chuva). Custo zero.
- Sons: `tools/sfx.py` (chuva, passos na água, arranhar porta, casa). Trilha: testes/bichinhos/tools/music_soft.py.
- Montagem: `tools/build_v2.py` (frase de impacto no 1º segundo, legenda palavra por palavra, -14 LUFS).
- LTX-Video 0.9 (base) foi testado: ~62 s por clipe numa 4090 mas qualidade ruim (quadros cinza/borrados). Não usar.
- Wan 2.2 5B fica só para cenas-chave se precisar (~5 min e ~US$ 0,07 por clipe).
