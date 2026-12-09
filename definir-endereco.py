#!/usr/bin/env python3
"""Troca o endereço do site em todos os arquivos (pode ser rodado de novo para trocar outra vez).
Uso:  python3 definir-endereco.py https://CONTA.github.io/NOME-DO-REPOSITORIO/
      python3 definir-endereco.py https://www.seudominio.com.br/
"""
import sys, pathlib
if len(sys.argv) != 2 or not sys.argv[1].startswith('http'):
    sys.exit(__doc__)
novo = sys.argv[1].rstrip('/') + '/'
pasta = pathlib.Path(__file__).parent
memo = pasta / '.endereco'
antigo = memo.read_text().strip() if memo.exists() else '__URL__'
n = 0
for p in pasta.rglob('*'):
    if p.suffix in ('.html', '.xml', '.txt') and p.is_file():
        t = p.read_text(encoding='utf-8')
        if antigo in t:
            p.write_text(t.replace(antigo, novo), encoding='utf-8'); n += 1
memo.write_text(novo)
print(f'{n} arquivos atualizados com {novo}')
