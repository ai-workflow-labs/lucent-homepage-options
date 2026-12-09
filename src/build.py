"""Builds design-preview/index.html: the story homepage with per-section options.
Run: python build.py   (from this folder). Section files: sec/*.js, loaded in SECS order."""
import os, io, json
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'index.html')
SECS = [('header', 'Header'), ('hero', 'Hero'), ('trust', 'Trust bar'), ('quick', 'Quick access'), ('cost', 'Costs & coverage'),
        ('services', 'Services'), ('why', 'Why Lucent'), ('prevent', 'Lucent Prevent'), ('tech', 'Technology'),
        ('how', 'How it works'), ('prov', 'For providers'), ('faq', 'FAQs'), ('cta', 'Ready for clarity'), ('footer', 'Footer')]
rd = lambda p: io.open(os.path.join(HERE, p), encoding='utf-8').read()
secjs = []
for f in sorted(os.listdir(os.path.join(HERE, 'sec'))):
    if f.endswith('.js'):
        secjs.append('/* ---- sec/%s ---- */\n' % f + rd('sec/' + f))
body = '\n'.join('<div class="sec" data-sec="%s" data-name="%s"></div>' % (k, n) for k, n in SECS)
html = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Lucent Imaging · Homepage story preview (local)</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Inter+Tight:wght@500;600;700&family=Source+Serif+4:ital,opsz,wght@1,8..60,500;1,8..60,600&display=swap">
<style>%s</style>
</head>
<body>
<main id="page">
%s
</main>
<script>%s</script>
<script>%s</script>
<script>%s</script>
<script>S.boot();</script>
</body>
</html>
''' % (rd('core.css'), body, rd('content.js'), rd('core.js'), '\n'.join(secjs))
io.open(OUT, 'w', encoding='utf-8', newline='\n').write(html)
print('written', len(html), 'sections files:', len(secjs))
