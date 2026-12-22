"""Makes words.txt from folders of word lists and a dictionary: python3 make-words.py LISTS DICTIONARY
Most words count only when they stand alone. One that no ordinary word contains also counts inside others. Encoded, so nobody reads them by accident."""
import base64, json, pathlib, re, sys, unicodedata
plain = lambda s: re.sub(r'[^\w]|_', '', ''.join(c for c in unicodedata.normalize('NFKD', s.lower()) if not unicodedata.combining(c)))
said = {plain(w) for f in pathlib.Path(sys.argv[1]).iterdir() for w in f.read_text('utf8').splitlines()}
said = {w for w in said if len(w) >= 3}
usual = {plain(w) for w in open(sys.argv[2], encoding='utf8')}
own = lambda w, x: x in said or (x.startswith(w) and len(x) <= len(w) + 3)
inside = sorted(w for w in said if len(w) >= 5 and not any(w in x and not own(w, x) for x in usual))
out = json.dumps({'alone': sorted(said - set(inside)), 'inside': inside}, ensure_ascii=False)
b = base64.b64encode(out.encode()).decode()
print('# From github.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words (CC BY 4.0), sorted by tools/make-words.py.')
print('\n'.join(b[i:i + 160] for i in range(0, len(b), 160)))
print(len(said), 'words,', len(inside), 'also inside others', file=sys.stderr)
