window.kajaPostHelper=`# kaja-post-helper.py: fetches and sends mail for Kaja Post, on this computer only.
#
# A page in a browser cannot speak to a mail service, so this small program does it. It listens on 127.0.0.1, which
# nothing outside this computer can reach, and answers only a page that knows the key shown in its window.
# The password for each address is kept locked: by Windows to your own sign-in, by the Mac in its keychain.
# It sends a letter only when Send is pressed in Kaja.
#
# Run it with:  python kaja-post-helper.py          (add "add" to add an address, "forget" to take one off)
# It uses nothing but Python itself, 3.8 or newer.
import base64, ctypes, getpass, hmac, imaplib, json, os, re, secrets, smtplib, socket, ssl, subprocess, sys, threading, time
from datetime import datetime, timedelta
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = 8785
HOME = os.path.join(os.environ.get('APPDATA') or os.path.expanduser('~/.config'), 'KajaPost')
CONF = os.path.join(HOME, 'post.json')
WIN, MAC = os.name == 'nt', sys.platform == 'darwin'
imaplib._MAXLINE = 20_000_000
SERVICES = {
    'gmail.com': ('imap.gmail.com', 993, 'smtp.gmail.com', 465), 'googlemail.com': ('imap.gmail.com', 993, 'smtp.gmail.com', 465),
    'icloud.com': ('imap.mail.me.com', 993, 'smtp.mail.me.com', 587), 'me.com': ('imap.mail.me.com', 993, 'smtp.mail.me.com', 587), 'mac.com': ('imap.mail.me.com', 993, 'smtp.mail.me.com', 587),
    'yahoo.com': ('imap.mail.yahoo.com', 993, 'smtp.mail.yahoo.com', 465), 'yahoo.ca': ('imap.mail.yahoo.com', 993, 'smtp.mail.yahoo.com', 465), 'aol.com': ('imap.aol.com', 993, 'smtp.aol.com', 465),
    'fastmail.com': ('imap.fastmail.com', 993, 'smtp.fastmail.com', 465), 'gmx.com': ('imap.gmx.com', 993, 'mail.gmx.com', 587), 'zoho.com': ('imap.zoho.com', 993, 'smtp.zoho.com', 465),
}
WHERE = {'gmail.com': 'myaccount.google.com/apppasswords', 'icloud.com': 'account.apple.com, under Sign-In and Security',
         'yahoo.com': 'login.yahoo.com/account/security', 'fastmail.com': 'Settings, then Privacy and Security'}


# ---------------------------------------------------------------- keeping
def load():
    try:
        with open(CONF, encoding='utf-8') as f:
            return json.load(f)
    except (OSError, ValueError):
        return {'key': ''.join(secrets.choice('ABCDEFGHJKMNPQRSTUVWXYZ23456789') for _ in range(12)), 'accounts': []}


def save(c):
    os.makedirs(HOME, exist_ok=True)
    fd = os.open(CONF + '.new', os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, 'w', encoding='utf-8') as f:
        json.dump(c, f, indent=1)
    os.replace(CONF + '.new', CONF)


class Blob(ctypes.Structure):
    _fields_ = [('n', ctypes.c_ulong), ('p', ctypes.POINTER(ctypes.c_char))]


def dpapi(data, lock):
    a, out = Blob(len(data), ctypes.cast(ctypes.create_string_buffer(data, len(data)), ctypes.POINTER(ctypes.c_char))), Blob()
    f = ctypes.windll.crypt32.CryptProtectData if lock else ctypes.windll.crypt32.CryptUnprotectData
    if not f(ctypes.byref(a), None, None, None, None, 1, ctypes.byref(out)):
        raise OSError('Windows would not ' + ('lock' if lock else 'unlock') + ' the password.')
    r = ctypes.string_at(out.p, out.n)
    ctypes.windll.kernel32.LocalFree(out.p)
    return r


def keep_password(a, pw):
    if WIN:
        a['pw'] = 'w:' + base64.b64encode(dpapi(pw.encode(), True)).decode()
    elif MAC:
        subprocess.run(['security', 'add-generic-password', '-U', '-s', 'KajaPost', '-a', a['address'], '-w', pw], check=True)
        a['pw'] = 'k:'
    else:
        a['pw'] = 'p:' + base64.b64encode(pw.encode()).decode()   # the file itself can be read by you alone


def password(a):
    k, v = a['pw'][:2], a['pw'][2:]
    if k == 'w:':
        return dpapi(base64.b64decode(v), False).decode()
    if k == 'k:':
        return subprocess.run(['security', 'find-generic-password', '-s', 'KajaPost', '-a', a['address'], '-w'], check=True, capture_output=True, text=True).stdout.rstrip('\\n')
    return base64.b64decode(v).decode()


# ---------------------------------------------------------------- the mail service
def tls():
    return ssl.create_default_context()


def local(host):
    return host in ('127.0.0.1', 'localhost')


def smtp(a):
    if a['sport'] == 465:
        s = smtplib.SMTP_SSL(a['smtp'], 465, timeout=60, context=tls())
    else:
        s = smtplib.SMTP(a['smtp'], a['sport'], timeout=60)
        if s.has_extn('starttls') or s.ehlo() and s.has_extn('starttls'):
            s.starttls(context=tls())
            s.ehlo()
        elif not local(a['smtp']):
            s.quit()
            raise Trouble('The mail service offers no safe way in for sending.')
    if s.has_extn('auth'):
        s.login(a.get('user') or a['address'], password(a))
    return s


class Trouble(Exception):
    pass


class Box:
    """One address, with its line to the mail service held open between calls."""

    def __init__(self, a):
        self.a, self.m, self.lock, self.used, self.map = a, None, threading.RLock(), 0, None

    def line(self):
        if self.m and time.time() - self.used < 25 * 60:
            try:
                if self.m.noop()[0] == 'OK':
                    self.used = time.time()
                    return self.m
            except (imaplib.IMAP4.error, OSError):
                pass
        a = self.a
        m = imaplib.IMAP4(a['imap'], a['iport'], timeout=60) if local(a['imap']) and a['iport'] != 993 else imaplib.IMAP4_SSL(a['imap'], a['iport'], ssl_context=tls(), timeout=60)
        m.login(a.get('user') or a['address'], password(a))
        self.caps = m.capability()[1][0].decode().upper().split()   # what it can do is often told only after signing in
        self.m, self.used = m, time.time()
        return m

    def ok(self, r):
        if r[0] != 'OK':
            raise Trouble((r[1][0] or b'the mail service said no').decode('utf-8', 'replace') if r[1] else 'the mail service said no')
        return r[1]

    def folders(self, again=False):
        if self.map and not again:
            return self.map
        out = []
        for l in self.ok(self.line().list()):
            if l is None:
                continue
            lit = None
            if isinstance(l, tuple):
                l, lit = l[0], l[1]
            m = re.match(rb'\\(([^)]*)\\) ("(?:[^"\\\\]|\\\\.)*"|NIL) (.*)$', l)
            if not m:
                continue
            fl, sep, name = m.group(1).decode().lower(), m.group(2).decode().strip('"'), (lit or m.group(3)).decode('ascii', 'replace')
            if lit is None and name[:1] == '"':
                name = re.sub(r'\\\\(.)', r'\\1', name[1:-1])
            if '\\\\noselect' in fl or '\\\\nonexistent' in fl:
                continue
            show = utf7(name)
            short = show.split(sep)[-1] if sep and sep != 'NIL' else show
            role = 'inbox' if name.upper() == 'INBOX' else None
            for f, r in (('\\\\sent', 'sent'), ('\\\\drafts', 'drafts'), ('\\\\trash', 'bin'), ('\\\\junk', 'junk'), ('\\\\archive', 'archive'), ('\\\\all', '!all'), ('\\\\flagged', '!skip'), ('\\\\important', '!skip')):
                if f in fl.split():
                    role = r
            out.append({'name': name, 'show': re.sub(r'^\\[Gmail\\]/|^INBOX[./]', '', show), 'role': role, 'short': short.lower()})
        for r, names in (('sent', ('sent', 'sent items', 'sent messages', 'sent mail')), ('drafts', ('drafts', 'draft')), ('bin', ('trash', 'deleted', 'deleted items', 'deleted messages', 'bin')), ('junk', ('junk', 'spam', 'junk e-mail', 'junk email', 'bulk mail')), ('archive', ('archive', 'archives'))):
            if not any(f['role'] == r for f in out):
                for f in out:
                    if not f['role'] and f['short'] in names:
                        f['role'] = r
                        break
        self.map = out
        return out

    def place(self, to):
        """The folder's own name at the service, for one of Kaja's (made there when it is not)."""
        L = self.folders()
        for f in L:
            if f['role'] == to or (not f['role'] and (f['name'] == to or f['show'] == to)):
                return f['name']
        if to == 'archive':
            for f in L:
                if f['role'] == '!all':
                    return f['name']
        name = to7({'archive': 'Archive', 'bin': 'Trash', 'junk': 'Junk', 'sent': 'Sent', 'drafts': 'Drafts'}.get(to, to))
        self.ok(self.line().create(q(name)))
        self.folders(True)
        return name

    def select(self, folder, write=False):
        m = self.line()
        self.ok(m.select(q(folder), readonly=not write))
        v = m.response('UIDVALIDITY')[1]
        return m, int(v[0]) if v and v[0] else 0

    def sync(self, folder, val, since, days, most):
        m, now = self.select(folder)
        if val and val != now:
            since = 0
        day = (datetime.now() - timedelta(days=int(days))).strftime('%d-%b-%Y')
        uids = [int(x) for x in (self.ok(m.uid('SEARCH', None, 'SINCE', day))[0] or b'').split()]
        fresh = [u for u in uids if u > since]
        out, size = [], 0
        for u in fresh[:most]:
            r = self.ok(m.uid('FETCH', str(u), '(FLAGS BODY.PEEK[])'))
            for p in r:
                if isinstance(p, tuple):
                    f = re.search(rb'FLAGS \\(([^)]*)\\)', p[0] + (r[-1] if isinstance(r[-1], bytes) else b''))
                    out.append({'uid': u, 'flags': f.group(1).decode() if f else '', 'raw': base64.b64encode(p[1]).decode()})
                    size += len(p[1])
                    break
            since = u
            if size > 15_000_000:
                break
        more = bool(fresh) and since < fresh[-1]
        flags = None
        if not more:
            flags = []
            if uids:
                for l in self.ok(m.uid('FETCH', '%d:*' % uids[0], '(FLAGS)')):
                    l = l[0] if isinstance(l, tuple) else l
                    a, b = re.search(rb'UID (\\d+)', l or b''), re.search(rb'FLAGS \\(([^)]*)\\)', l or b'')
                    if a:
                        flags.append([int(a.group(1)), b.group(1).decode() if b else ''])
        return {'val': now, 'uid': since, 'letters': out, 'more': more, 'flags': flags, 'low': uids[0] if uids else 0}

    def do(self, j):
        folder, uid = j['k'].rsplit('|', 1)
        if not uid.isdigit():
            return
        m, _ = self.select(folder, True)
        if j['do'] == 'flag':
            if j['flag'] in ('Seen', 'Flagged', 'Answered'):
                m.uid('STORE', uid, '+FLAGS' if j['on'] else '-FLAGS', '(\\\\%s)' % j['flag'])
            return
        if j['do'] == 'move':
            to = self.place(j['to'])
            if to == folder:
                return
            m, _ = self.select(folder, True)
            if 'MOVE' in self.caps:
                self.ok(m.uid('MOVE', uid, q(to)))
                return
            self.ok(m.uid('COPY', uid, q(to)))
        if j['do'] in ('move', 'gone'):
            m.uid('STORE', uid, '+FLAGS', '(\\\\Deleted)')
            if 'UIDPLUS' in self.caps:
                m.uid('EXPUNGE', uid)
            else:
                m.expunge()

    def send(self, frm, to, raw):
        s = smtp(self.a)
        try:
            no = s.sendmail(frm, to, raw)
        finally:
            try:
                s.quit()
            except (smtplib.SMTPException, OSError):
                pass
        if 'gmail' not in self.a['smtp']:
            try:   # the letter has gone; the copy kept at the service is a kindness
                self.line().append(q(self.place('sent')), '(\\\\Seen)', imaplib.Time2Internaldate(time.time()), raw)
            except (imaplib.IMAP4.error, OSError, Trouble):
                pass
        return {'refused': list(no)}


def q(n):
    return '"' + n.replace('\\\\', '\\\\\\\\').replace('"', '\\\\"') + '"'


def utf7(s):
    return re.sub(r'&([^-]*)-', lambda m: base64.b64decode(m.group(1).replace(',', '/') + '===').decode('utf-16-be', 'replace') if m.group(1) else '&', s)


def to7(s):
    return re.sub(r'[^\\x20-\\x25\\x27-\\x7e]+', lambda m: '&-' if set(m.group(0)) == {'&'} and len(m.group(0)) == 1 else '&' + base64.b64encode(m.group(0).encode('utf-16-be')).decode().rstrip('=').replace('/', ',') + '-', s)


# ---------------------------------------------------------------- the door
class Door(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, *a):
        pass

    def reply(self, code, o):
        b = json.dumps(o).encode()
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(b)))
        self.heads()
        self.end_headers()
        self.wfile.write(b)

    def heads(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, X-Kaja-Key')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Private-Network', 'true')
        self.send_header('Access-Control-Max-Age', '600')

    def do_OPTIONS(self):
        self.send_response(204)
        self.heads()
        self.send_header('Content-Length', '0')
        self.end_headers()

    def do_POST(self):
        n = int(self.headers.get('Content-Length') or 0)
        if n > 80_000_000:
            self.close_connection = True
            return self.reply(413, {'error': 'That is too large to send.'})
        raw = self.rfile.read(n)
        if (self.headers.get('Host') or '').split(':')[0] not in ('127.0.0.1', 'localhost'):
            return self.reply(403, {'error': 'no'})
        if not hmac.compare_digest((self.headers.get('X-Kaja-Key') or '').encode(), CFG['key'].encode()):
            time.sleep(1)
            return self.reply(403, {'error': 'The key does not match the one in the helper\\u2019s window.'})
        try:
            j = json.loads(raw or b'{}')
            if self.path == '/hello':
                return self.reply(200, {'ok': 1, 'accounts': [{'id': a['id'], 'address': a['address'], 'name': a.get('name', '')} for a in CFG['accounts']]})
            if self.path == '/do':
                for x in j.get('jobs', []):
                    b = BOX.get(x.get('acc'))
                    if b:
                        with b.lock:
                            try:
                                b.do(x)
                            except (Trouble, imaplib.IMAP4.error) as e:
                                say('Could not do something asked of %s: %s' % (b.a['address'], e))
                return self.reply(200, {'ok': 1})
            b = BOX.get(j.get('acc'))
            if not b:
                return self.reply(404, {'error': 'The helper does not have that address.'})
            with b.lock:
                if self.path == '/folders':
                    r = {'folders': [{'name': f['name'], 'show': f['show'], 'role': f['role']} for f in b.folders(True) if not (f['role'] or '').startswith('!')]}
                elif self.path == '/sync':
                    r = b.sync(j['folder'], int(j.get('val') or 0), int(j.get('since') or 0), int(j.get('days') or 90), min(100, int(j.get('max') or 25)))
                elif self.path == '/send':
                    r = b.send(j['from'], j['to'], base64.b64decode(j['raw']))
                    say('Sent a letter from %s.' % b.a['address'])
                else:
                    return self.reply(404, {'error': 'no'})
            self.reply(200, r)
        except smtplib.SMTPAuthenticationError:
            self.reply(200, {'error': 'the mail service did not accept the password.'})
        except smtplib.SMTPRecipientsRefused as e:
            self.reply(200, {'error': 'the mail service did not accept ' + ', '.join(e.recipients) + '.'})
        except (imaplib.IMAP4.error, smtplib.SMTPException, Trouble) as e:
            BOX_drop(j)
            self.reply(200, {'error': plain(e)})
        except (socket.timeout, OSError) as e:
            BOX_drop(j)
            self.reply(200, {'error': 'the mail service could not be reached (%s).' % plain(e)})
        except (KeyError, ValueError, TypeError):
            self.reply(400, {'error': 'The helper did not understand.'})


def BOX_drop(j):
    b = BOX.get(j.get('acc')) if isinstance(j, dict) else None
    if b:
        b.m = None


def plain(e):
    a = e.args[0] if getattr(e, 'args', None) else e
    return (a.decode('utf-8', 'replace') if isinstance(a, bytes) else str(a))[:300]


def say(t):
    print(datetime.now().strftime('%H:%M  ') + t, flush=True)


# ---------------------------------------------------------------- adding an address
def add():
    print('\\nWhich address should Kaja fetch? (leave empty to stop)')
    ad = input('  Address: ').strip()
    if '@' not in ad:
        return False
    dom = ad.split('@')[1].lower()
    if dom in ('outlook.com', 'hotmail.com', 'live.com', 'msn.com'):
        print('\\n  Microsoft no longer lets programs like this one into Outlook.com and Hotmail with a password.\\n  Letters saved from there (.eml, .msg) can still be brought into Kaja Post by hand.')
        return True
    s = SERVICES.get(dom)
    if not s:
        print('  This one is not in the list, so its servers are needed. Your mail service\\'s help pages name them.')
        i = input('  Incoming (IMAP) server [imap.%s]: ' % dom).strip() or 'imap.' + dom
        o = input('  Outgoing (SMTP) server [smtp.%s]: ' % dom).strip() or 'smtp.' + dom
        p = input('  Outgoing port, 465 or 587 [465]: ').strip()
        s = (i, 993, o, int(p) if p.isdigit() else 465)
    print('  Use an app password, not the one you sign in with.' + (' You make one at ' + WHERE[dom] + '.' if dom in WHERE else ''))
    pw = getpass.getpass('  App password (nothing shows as you type): ')
    if 'gmail' in s[0]:
        pw = pw.replace(' ', '')
    a = {'id': 'a' + secrets.token_hex(4), 'address': ad, 'name': input('  Your name, as people see it: ').strip(), 'imap': s[0], 'iport': s[1], 'smtp': s[2], 'sport': s[3]}
    keep_password(a, pw)
    print('  Trying it...')
    try:
        Box(a).line().logout()
        smtp(a).quit()
    except (imaplib.IMAP4.error, smtplib.SMTPException, OSError, Trouble) as e:
        print('  It did not work: ' + plain(e))
        return True
    CFG['accounts'] = [x for x in CFG['accounts'] if x['address'].lower() != ad.lower()] + [a]
    save(CFG)
    print('  ' + ad + ' is ready.')
    return True


CFG = load()
BOX = {}


def main():
    if 'forget' in sys.argv[1:]:
        for i, a in enumerate(CFG['accounts']):
            print(i + 1, a['address'])
        n = input('Which number should go? ').strip()
        if n.isdigit() and 0 < int(n) <= len(CFG['accounts']):
            print(CFG['accounts'].pop(int(n) - 1)['address'] + ' is gone from here.')
            save(CFG)
        return
    if 'add' in sys.argv[1:] or not CFG['accounts']:
        while add():
            pass
    if not CFG['accounts']:
        return
    save(CFG)
    for a in CFG['accounts']:
        BOX[a['id']] = Box(a)
    try:
        s = ThreadingHTTPServer(('127.0.0.1', PORT), Door)
    except OSError:
        print('The helper is running already.')
        return
    s.daemon_threads = True
    print('\\nKaja\\'s post helper is running for ' + ', '.join(a['address'] for a in CFG['accounts']) + '.\\n\\n    The key:  ' + CFG['key'] + '\\n\\nIn Kaja Post, press Settings, then Your mail, and put the key there.\\nLeave this window open while you use it. To add another address, run it again with the word  add  after its name.\\n', flush=True)
    try:
        s.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        pass
`;
