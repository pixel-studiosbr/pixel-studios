"""Atualiza uma cópia do HTML a partir dos fontes. Execute com Python 3."""
from pathlib import Path
base = Path(__file__).resolve().parent / 'site'
read = lambda filename: (base / filename).read_text(encoding='utf-8')
html = read('index.html')
sdk = read('pixel-sdk.js')
ui = read('pixel-id.js').split('\n',1)[1]
css = read('pixel-id.css')
start = html.index('#pid .notice:not(:empty)')
assert '<script type="module">\n// Pixel SDK' in html[start:]
content = html[:start] + css + '</style>\n<script type="module">\n' + sdk.replace('export ','') + '\n' + ui + '\n</script></body></html>'
(base / 'index-atualizado.html').write_bytes(content.encode())
print('Confira site/index-atualizado.html antes de substituir o index.html.')
