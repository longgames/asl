#!/usr/bin/env python3
"""Składa podgląd gry jako Artifact na claude.ai (jeden plik HTML).

Użycie: python3 scripts/build-artifact.py <katalog_wyjściowy>
Tworzy <katalog>/arise.html: bez manifestu, service workera i banerów PWA
(w ramce podglądu nie działają), z ikoną wbudowaną jako data: URI.
"""
import base64, re, sys

out = sys.argv[1]
html = open('index.html', encoding='utf-8').read()
html = re.sub(r'\s*<!-- PWA:start -->.*?<!-- PWA:end -->', '', html, flags=re.S)
icon = 'data:image/png;base64,' + base64.b64encode(open('icons/favicon-32.png', 'rb').read()).decode()
html = html.replace('</title>', '</title>\n  <link rel="icon" type="image/png" href="' + icon + '">', 1)
assert "register('./sw.js')" not in html and 'id="install-banner"' not in html and 'manifest.webmanifest' not in html
open(out + '/arise.html', 'w', encoding='utf-8').write(html)
print('ok', len(html), 'bajtów')
