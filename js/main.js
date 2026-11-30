/* ---------- Writeup data (georgenadejde.github.io/tryhackme, /bandit, github.com/georgenadejde/htb) ---------- */
var T = 'https://georgenadejde.github.io/tryhackme/';
var TOPICS = { w: 'Web', n: 'Network', o: 'Offensive', d: 'Defensive and forensics', c: 'Crypto', s: 'Linux and Windows', f: 'Foundations' };
var thm = [
['Active Directory Basics','ActiveDirectoryBasics','s','windows activedirectory'],['Active Recon','ActiveRecon','n','ping traceroute telnet'],
['Advent Calendar 2019','AdventCalendar2019','f','cookie base64 dirsearch'],['Advent Calendar 2020','AdventCalendar2020','f','cookie http url'],
['Advent Calendar 2021','AdventCalendar2021','f','authentication authorisation contentdiscovery'],['Advent Calendar 2022','AdventCalendar2022','f','frameworks mitre iso'],
['Authentication Bypass','Intro%20to%20Web%20Hacking/Authentication%20Bypass','w','cookie'],['Bash Scripting','Bashscripting','s','linux bashscripting'],
['Blue','Exploitation%20Basics/Blue','o','windows eternalblue'],['Burp Suite Basics','BurpSuite/BurpSuiteBasics','w','burpsuite'],
['Burp Suite Extensions','BurpSuite/Burp%20Suite%20Extensions','w','burp'],['Burp Suite Intruder','BurpSuite/Burp%20Suite%20Intruder','w','burpsuite intruder'],
['Burp Suite Other Modules','BurpSuite/BurpSuite%20Other%20Modules','w','burp'],['Burp Suite Repeater','BurpSuite/Burp%20Suite%20Repeater','w','burpsuite repeater'],
['Burp Suite: The Basics','BurpSuite/Burp%20Suite%20-%20the%20basics','w','burp'],['CAPA: The Basics','CAPA%20-%20The%20Basics','d','blueteam malware incidentresponse'],
['Careers in Cyber','CarrersInCyber','f','career'],['Command Injection','Intro%20to%20Web%20Hacking/Command%20Injection','w','rce'],
['Common Attacks','CommonAttacks','d','phishing socialengineering malware'],['Content Discovery','ContentDiscovery','w','osint dirb ffuf'],
['Cryptography Basics','Cryptography/Cryptography%20Basics','c','crypto'],['CyberChef: The Basics','CyberChef_TheBasics','d','tools incidentresponse blueteam'],
['DNS in Detail','DNSInDetail','n','dns networking'],['Digital Forensics Fundamentals','Digital%20Forensics%20Fundamentals','d','digitalforensics'],
['Exploit Vulnerabilities','VulnerabilityResearch/ExploitVulnerabilities','o','rapid7 nessus vulnerability'],['Extending Your Network','Extending%20Your%20Network','n','network'],
['File Inclusion','Intro%20to%20Web%20Hacking/File%20Inclusion','w','lfi'],['Firewall Fundamentals','Security%20Solutions/Firewall%20Fundamentals','d','firewall'],
['FlareVM: Arsenal of Tools','FlareVM%20-Arsenal%20of%20Tools','d','reverseengineering blueteam debug'],['Gobuster: The Basics','Offensive%20Security%20Tooling/Gobuster%20-The%20Basics','o','gobuster'],
['Google Dorking','GoogleDorking','w','googledorking seo robots'],['HTTP in Detail','HTTPInDetail','n','networking http https'],
['Hacker Methodology','HackerMethodology','o','nmap dirb dirbuster'],['Hashing Basics','Cryptography/Hashing%20Basics','c','hash hashcat johntheripper'],
['History of Malware','HistoryOfMalware','d','malware creeper arpanet'],['How Websites Work','How%20Websites%20Work','w','web'],
['Hydra','Offensive%20Security%20Tooling/Hydra','o','hydra'],['IDOR','Intro%20to%20Web%20Hacking/IDOR','w','idor'],
['IDS Fundamentals','Security%20Solutions/IDS%20Fundamentals','d','ids'],['Incident Response Fundamentals','Incident%20Response%20Fundamentals','d','incidentresponse'],
['Intro to Defensive Security','IntroToDefensiveSecurity/IntroToDefensiveSecurity','d','blueteam'],['Intro to Digital Forensics','IntroToDefensiveSecurity/IntroToDigitalForensics','d','forensics exiftool pdfinfo'],
['Intro to LAN','IntroToLAN','n','networking subnetting arp'],['Intro to Offensive Security','IntroToOffensiveSecurity/IntroToOffensiveSecurity','o',''],
['Intro to Research','IntroToResearch','f','cve man'],['Intro to Security Operations','IntroToDefensiveSecurity/IntroToSecurityOperations','d','soc'],
['Intro to x86-64','IntroTox86-64','o','assembly radare2'],['Intro to Cross-site Scripting','Intro%20to%20Web%20Hacking/Intro%20to%20Cross-site%20Scripting','w','xss'],
['Intro to SIEM','Security%20Solutions/Intro%20to%20SIEM','d','siem logs'],['Intro to SSRF','Intro%20to%20Web%20Hacking/Intro%20to%20SSRF','w','ssrf'],
['Introduction to Cryptography','Introduction%20To%20Cryptography','c','crypto'],['Introductory Networking','IntroductoryNetworking','n','networking osi tcp-ip'],
['JavaScript Essentials','Web%20Hacking/JavaScript%20Essentials','w','javascript'],['John the Ripper: The Basics','Cryptography/John%20the%20Ripper%20-%20The%20Basics','c','johntheripper'],
['Linux Fundamentals 1','LinuxFundamentalsPart1','s','linux find'],['Linux Fundamentals 2','LinuxFundamentalsPart2','s','linux'],
['Linux Fundamentals 3','LinuxFundamentalsPart3','s','linux scp systemctl'],['Linux Privilege Escalation','PrivilegeEscalation/LinuxPrivilegeEscalation','o','privesc suid nfs'],
['Linux Shell','LinuxShell','s','linux shell'],['Linux Strength Training','LinuxStrengthTraining','s','linux find hashing'],
['Logs Fundamentals','Logs%20Fundamentals','d','logs incidentresponse blueteam'],['Malware Introductory','MalwareIntroductory','d','malware remmina rdp'],
['Metasploit: Exploitation','Exploitation%20Basics/Metasploit%20-%20Exploitation','o','metasploit'],['Metasploit: Introduction','Exploitation%20Basics/Metasploit%20-%20Introduction','o','metasploit'],
['Metasploit: Meterpreter','Exploitation%20Basics/Metasploit%20-%20Meterpreter','o','metasploit meterpreter'],['Moniker Link (CVE-2024-21413)','Exploitation%20Basics/Moniker%20Link%20(CVE-2024-21413)','o','outlook cve vulnerability'],
['Net Sec Challenge','NetworkSecurity/net_sec_challenge','n','ctf http ssh'],['Network Security','IntroToOffensiveSecurity/NetworkSecurity','n','network'],
['Network Services','Network%20Services/NetworkServices','n','network smb telnet ftp'],['Network Services 2','Network%20Services/NetworkServices_2','n','nfs smtp mysql'],
['Networking','Networking','n','networking networkaddressing gateway'],['Networking Concepts','Networking%20Concepts','n','networking tcp udp'],
['Networking Core Protocols','Networking%20Core%20Protocols','n','dns whois https'],['Networking Essentials','Networking%20Essentials','n','networking dhcp arp'],
['Networking Secure Protocols','Networking%20Secure%20Protocols','n','tls https smtps'],['Nmap','Nmap','n','nmap ports networking'],
['Nmap Advanced Port Scans','NetworkSecurity/Nmap_Advanced_Port_Scans','n','nmap nullscan xmas'],['Nmap Post Port Scans','NetworkSecurity/Nmap_Post_Port_Scans','n','nse nmap'],
['Nmap: Basic Port Scans','NetworkSecurity/NmapBasicPortScans','n','nmap'],['Nmap: Live Host Discovery','NetworkSecurity/NmapLiveHostDiscovery','n','nmap arp networking'],
['Nmap: The Basics','Nmap%20-%20The%20Basics','n','nmap'],['OSI Model','OSIModel','n','osi'],
['OWASP Juice Shop','OWASPJuiceShop','w','owasp'],['OWASP Top 10','OWASPTop10','w','owasp'],['OWASP Top 10 2021','OWASP%20Top%2010%20-%202021','w','owasp'],
['OWASP Top 10 2025: Application Design Flaws','OWASP%20Top%2010%20(2025)/OWASP%20Top%2010%202025%20-%20Application%20Design%20Flaws','w','owasp'],
['OWASP Top 10 2025: IAAA Failures','OWASP%20Top%2010%20(2025)/OWASP%20Top%2010%202025%20-%20IAAA%20Failures','w','owasp iaaa'],
['OWASP Top 10 2025: Insecure Data Handling','OWASP%20Top%2010%20(2025)/OWASP%20Top%2010%202025%20-%20Insecure%20Data%20Handling','w','owasp'],
['Operating System Security','IntroToOffensiveSecurity/OperatingSystemSecurity','s','os'],['Packets and Frames','Packets%20And%20Frames','n','network'],
['Passive Recon','PassiveRecon','n','whois nslookup dig'],['Pentesting Fundamentals','PentestingFundamentals','o','pentesting'],
['Principles of Security','PrinciplesOfSecurity','f','cia privileges'],['Protocols and Servers','NetworkSecurity/Protocols_and_Servers','n','ftp http imap'],
['Protocols and Servers 2','NetworkSecurity/Protocols_and_Servers_2','n','hydra mitm ssh'],['Public Key Cryptography Basics','Cryptography/Public%20Key%20Cryptography%20Basics','c','rsa dh ssh'],
['Putting It All Together','Putting%20It%20All%20Together','w','web'],['Python Basics','PythonBasics','s','python programming'],
['REMnux: Getting Started','REMnux%20-%20Getting%20Started','d','staticanalysis malware reverseengineering'],['REmux The Tmux','REmux%20The%20Tmux','s','tmux'],
['Race Conditions','Intro%20to%20Web%20Hacking/RaceConditions','w','racecondition'],['SOC Fundamentals','SOC%20Fundamentals','d','blueteam soc'],
['SQL Fundamentals','Web%20Hacking/SQL%20Fundamentals','w','sql sqlinjection'],['SQL Injection','Intro%20to%20Web%20Hacking/SQL%20Injection','w','sql sqlinjection'],
['SQLMap: The Basics','Offensive%20Security%20Tooling/SQLMap%20-%20The%20Basics','o','sqlmap'],['Search Skills','SearchSkills','f','web'],
['Security Principles','Security%20Principles','f','cia dad iso'],['Shells Overview','Offensive%20Security%20Tooling/Shells%20Overview','o','shells'],
['Subdomain Enumeration','Intro%20to%20Web%20Hacking/Subdomain%20Enumeration','w','osint sublist3r'],['Tcpdump: The Basics','Tcpdump%20-%20The%20Basics','n','tcpdump'],
['The Find Command','TheFindCommand','s','linux find'],['Training Impact on Teams','Training%20Impact%20on%20Teams','f',''],
['Vulnerabilities 101','VulnerabilityResearch/Vulnerabilities_101','o','vulnerability cvss vpr'],['Vulnerability Capstone','VulnerabilityResearch/VulnerabilityCapstone','o','ctf searchsploit vulnerability'],
['Vulnerability Scanner Overview','Security%20Solutions/Vulnerability%20Scanner%20Overview','d','cve cvss openvas vulnerability'],['Vulnversity','Vulnversity','o','nmap gobuster privilegeescalation'],
['Walking an Application','WalkingAnApplication','w','web'],['Web Application Basics','Web%20Hacking/Web%20Application%20Basics','w','web'],
['Web Application Security','IntroToOffensiveSecurity/WebApplicationSecurity','w','webserver idor'],['Web Fundamentals','WebFundamentals','w','web'],
['What Is Networking','WhatIsNetworking','n','networking ping'],['What the Shell?','PrivilegeEscalation/WhattheShell%3F','o','netcat metasploit msfvenom'],
['Windows Command Line','WindowsCommandLine','s','windows cmd'],['Windows Fundamentals 1','WindowsFundamentals1','s','windows'],
['Windows Fundamentals 2','WindowsFundamentals2','s','windows'],['Windows Fundamentals 3','WindowsFundamentals3','s','windows'],
['Windows PowerShell','WindowsPowershell','s','windows powershell'],['Windows Privilege Escalation','PrivilegeEscalation/WindowsPrivilegeEscalation','o','windows privesc'],
['Wireshark: The Basics','Wireshark%20-%20The%20Basics','n','wireshark networking'],['Yara','Yara','d','yara loki thor']
];
var banditTags = {8:'sort uniq',9:'strings grep binary',10:'base64 encoding',11:'rot13 tr encoding',12:'xxd hexdump gzip',13:'ssh privatekey',14:'netcat networking',15:'ssl tls openssl',16:'ssl tls openssl',17:'diff',18:'ssh bashrc',19:'setuid suid permissions',20:'setuid suid nc',21:'cron bash',22:'cron bash',23:'cron bash',24:'bruteforce scripting bash',25:'ssh privatekey shell',26:'ssh more vim',27:'git clone',28:'git log show',29:'git branch checkout',30:'git tag show',31:'git push gitignore',32:'shell escape',33:'final level'};
var all = thm.map(function (r) { return { t: r[0], u: T + r[1] + '/README.html', p: 'TryHackMe', k: r[2], g: r[3] }; });
for (var lv = 8; lv <= 33; lv++) all.push({ t: 'Bandit Level ' + lv, u: 'https://georgenadejde.github.io/bandit/bandit_' + lv + '/README.html', p: 'OverTheWire', k: 's', g: banditTags[lv] });
[['Cap','linux idor pcap ftp capabilities'],['Jerry','windows tomcat msfvenom war'],['Lame','linux samba metasploit']].forEach(function (m) {
  all.push({ t: m[0], u: 'https://github.com/georgenadejde/htb/tree/main/' + m[0], p: 'Hack The Box', k: 'o', g: m[1] });
});



var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- writeups finder ---------- */
var finder = (function () {
  var state = { q: '', p: 'All', k: 'all', expanded: false };
  var rows = document.getElementById('rows'), shown = document.getElementById('shown'), more = document.getElementById('more'), qEl = document.getElementById('q');
  function inTopic(x, k) { return k === 'all' || k.indexOf(x.k) > -1; }
  function match(x, q) { return !q || (x.t + ' ' + x.g + ' ' + x.p + ' ' + TOPICS[x.k]).toLowerCase().indexOf(q) > -1; }
  function chip(label, count, pressed, onClick) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.setAttribute('aria-pressed', pressed);
    b.innerHTML = label + (count != null ? '<small>' + count + '</small>' : ''); b.addEventListener('click', onClick); return b;
  }
  function renderChips() {
    var pf = document.getElementById('platforms'); pf.innerHTML = '';
    ['All', 'TryHackMe', 'OverTheWire', 'Hack The Box'].forEach(function (p) {
      var c = p === 'All' ? all.length : all.filter(function (x) { return x.p === p; }).length;
      pf.appendChild(chip(p, c, state.p === p, function () { state.p = p; renderChips(); render(); }));
    });
    var tp = document.getElementById('topics'); tp.innerHTML = '';
    tp.appendChild(chip('all topics', null, state.k === 'all', function () { state.k = 'all'; renderChips(); render(); }));
    Object.keys(TOPICS).forEach(function (k) {
      var c = all.filter(function (x) { return x.k === k; }).length;
      tp.appendChild(chip(TOPICS[k], c, state.k === k, function () { state.k = k; renderChips(); render(); }));
    });
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    var q = state.q.trim().toLowerCase();
    var list = all.filter(function (x) { return (state.p === 'All' || x.p === state.p) && inTopic(x, state.k) && match(x, q); });
    var filtered = q || state.p !== 'All' || state.k !== 'all';
    var view = list.slice(0, (state.expanded || filtered) ? list.length : 8);
    rows.innerHTML = view.length ? view.map(function (x) {
      return '<a class="wrow" href="' + x.u + '" target="_blank" rel="noopener"><b>' + esc(x.t) + '</b><span class="pf">' + x.p + '</span><span class="tp">' + TOPICS[x.k] + '</span></a>';
    }).join('') : '<p class="empty">grep: no match for "' + esc(state.q) + '". Try nmap or burp.</p>';
    shown.textContent = view.length + ' of ' + list.length + ' shown';
    more.hidden = view.length >= list.length; more.textContent = 'show all ' + list.length;
  }
  qEl.addEventListener('input', function (e) { state.q = e.target.value; render(); });
  more.addEventListener('click', function () { state.expanded = true; render(); });
  renderChips(); render();
})();

/* ---------- the scroll engine ---------- */
var chapters = Array.prototype.slice.call(document.querySelectorAll('.chapter'));
chapters.forEach(function (c, i) {
  c.style.zIndex = i + 1; c._stage = c.querySelector('.stage');
  var prev = c.previousElementSibling, next = c.nextElementSibling;
  c._overlaps = !!(prev && prev.classList.contains('chapter'));
  c._covered = !!(next && next.classList.contains('chapter'));
});
var track = document.getElementById('track');
function sizeTrack() { document.getElementById('record').style.setProperty('--shift', Math.max(0, track.scrollWidth - window.innerWidth) + 'px'); }
var traceP = -1;
function frame() {
  var vh = window.innerHeight, doc = document.documentElement;
  document.querySelector('.nav').style.setProperty('--page', (window.scrollY / Math.max(1, doc.scrollHeight - vh)).toFixed(4));
  chapters.forEach(function (c) { c._fade = 1; });
  chapters.forEach(function (c, ci) {
    if (!c._overlaps) return;
    var t = c.getBoundingClientRect().top;
    if (t > 0 && t < vh) { var k = 1 - t / vh, sm = function (x) { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
      c._fade = reduce ? 1 : sm(k * 2 - 1); chapters[ci - 1]._fade = Math.min(chapters[ci - 1]._fade, reduce ? 1 : sm(1 - k * 2)); }
  });
  chapters.forEach(function (c) {
    c.style.setProperty('--fade', c._fade.toFixed(3));
    var r = c.getBoundingClientRect(), len = c.offsetHeight - vh;
    /* the last screen of a chapter sits under the next one, so its story finishes one screen early */
    var vis = c._covered ? len - vh : len;
    var p = vis > 0 ? Math.min(1, Math.max(0, -r.top / vis)) : 0;
    c.style.setProperty('--p', p.toFixed(4));
    if (c._overlaps) {
      var st = c._stage;
      /* opacity only: the browser's own scrolling moves the screen, so nothing fights the scroll */
      var k = Math.min(1, Math.max(0, 1 - r.top / vh));
      st.style.opacity = reduce ? 1 : (k * k * (3 - 2 * k)).toFixed(3);
    }
    var n = +c.dataset.beats || 0;
    if (n) {
      var b = Math.min(n - 1, Math.floor(p * n * 0.9999));
      if (c._b !== b) { c._b = b; c.querySelectorAll('[data-b]').forEach(function (e) { e.classList.toggle('on', +e.dataset.b === b || (e.tagName === 'I' && +e.dataset.b <= b)); }); }
    }
    c.querySelectorAll('[data-at]').forEach(function (e) { e.classList.toggle('on', p >= +e.dataset.at); });
    if (c.id === 'hardware' && r.bottom > 0 && r.top < vh && Math.abs(p - traceP) > 0.002) { traceP = p; drawTrace(p); }
    if (c.id === 'stack') stack(p);
    if (c.id === 'chains') chains(p);
    if (c.id === 'projects') projects(p);
  });
  checkWins();
  var mid = vh * 0.5, cur = 'boot';
  document.querySelectorAll('main > section').forEach(function (s) { if (s.getBoundingClientRect().top < mid) cur = s.id === 'browse' ? 'chains' : s.id; });
  if (cur !== frame.cur) { frame.cur = cur; document.querySelectorAll('[data-for]').forEach(function (a) { a.setAttribute('aria-current', a.dataset.for === cur ? 'true' : 'false'); }); }
}
var ticking = false;
function request() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; frame(); }); } }
window.addEventListener('scroll', request, { passive: true });
window.addEventListener('resize', function () { traceP = -1; sizeTrack(); request(); });
window.addEventListener('load', function () { sizeTrack(); request(); });


/* the stack */
var layers = document.querySelectorAll('.layer'), railBtns = document.querySelectorAll('#rail button'), rail = document.getElementById('rail'), curL = -1;
function setLayer(l) {
  if (l === curL) return; curL = l;
  layers.forEach(function (e) { e.classList.toggle('on', +e.dataset.l === l); });
  document.querySelectorAll('[data-sk]').forEach(function (e) { e.classList.toggle('on', +e.dataset.sk === l); });
  railBtns.forEach(function (b) { var i = +b.dataset.l; b.classList.toggle('on', i === l); b.classList.toggle('past', i < l); });
  rail.style.setProperty('--depth', (l / (layers.length - 1)).toFixed(3));
  var hues = [28, 12, 345, 230, 200, 165, 135]; document.getElementById('stack').style.setProperty('--accent', 'hsl(' + hues[l] + ' 75% 68%)');
}
function stack(p) { setLayer(Math.min(layers.length - 1, Math.floor(p * layers.length * 0.9999))); }
railBtns.forEach(function (b) {
  b.addEventListener('click', function () {
    var c = document.getElementById('stack'), len = c.offsetHeight - window.innerHeight, i = +b.dataset.l;
    window.scrollTo({ top: c.offsetTop + len * ((i + 0.5) / layers.length), behavior: reduce ? 'auto' : 'smooth' });
  });
});

/* projects: which screen, how far it has scrolled */
var shots = document.querySelectorAll('#vp .shot'), vpEl = document.getElementById('vp'), ring = document.querySelector('#vp .ring'), pjUrl = document.getElementById('pj-url');
function projects(p) {
  var n = shots.length, f = Math.min(n - 0.0001, p * n), b = Math.floor(f), lp = f - b;
  var pj = b < 2 ? 0 : 1;
  document.getElementById('projects').style.setProperty('--accent', pj ? '#9575cd' : '');
  document.querySelectorAll('#projects [data-pj]').forEach(function (e) { e.classList.toggle('on', +e.dataset.pj === pj); });
  pjUrl.textContent = pj ? 'georgenadejde.github.io/CheatShip' + (b === 3 ? '/post-exploitation/linux-privesc/' : '/') : 'binary-analysis-assistant.streamlit.app';
  shots.forEach(function (s, i) {
    s.classList.toggle('on', i === b);
    if (i === b) { var over = Math.max(0, s.offsetHeight - vpEl.clientHeight); var t = reduce ? 0 : Math.min(1, Math.max(0, (lp - 0.15) / 0.75)); s.style.setProperty('--sy', (over * t * t * (3 - 2 * t)).toFixed(1)); }
  });
  ring.classList.toggle('on', b === 1 && lp > 0.35);
}

/* attack chains */
var lanes = document.querySelectorAll('.lane');
function chains(p) {
  lanes.forEach(function (lane, li) {
    var lp = reduce ? 1 : Math.min(1, Math.max(0, (p - 0.04 - li * 0.28) / 0.28));
    var nodes = lane.querySelectorAll('.node'), conns = lane.querySelectorAll('.conn'), pos = lp * (nodes.length - 1 + 0.999);
    nodes.forEach(function (nd, i) { nd.classList.toggle('on', pos >= i); });
    conns.forEach(function (cn, i) { cn.style.setProperty('--s', Math.min(1, Math.max(0, pos - i)).toFixed(3)); });
  });
}
var va = document.getElementById('v-att'), vd = document.getElementById('v-def'), lanesEl = document.getElementById('lanes');
function view(def) { lanesEl.classList.toggle('defender', def); va.setAttribute('aria-pressed', !def); vd.setAttribute('aria-pressed', def); }
va.addEventListener('click', function () { view(false); }); vd.addEventListener('click', function () { view(true); });

/* the power trace draws as the hardware chapter scrolls */
var tracePts = null;
function drawTrace(p) {
  var c = document.getElementById('trace'); var w = c.clientWidth, h = c.clientHeight; if (!w) return;
  var dpr = window.devicePixelRatio || 1;
  if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); tracePts = null; }
  var ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(246,231,215,0.07)'; ctx.lineWidth = 1;
  for (var i = 1; i < 10; i++) { var x = Math.round(w * i / 10) + 0.5; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (var j = 1; j < 8; j++) { var y = Math.round(h * j / 8) + 0.5; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  var n = 600;
  if (!tracePts) {
    var seed = 7; var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    tracePts = [];
    for (var k = 0; k < n; k++) { var t = k / n;
      var v = Math.sin(t * Math.PI * 44) * 0.18 + Math.sin(t * Math.PI * 10) * 0.08 + (rnd() - 0.5) * 0.22 + Math.exp(-Math.pow((t - 0.62) / 0.008, 2)) * 1.35;
      tracePts.push(h * 0.58 - v * h * 0.28); }
  }
  var upto = Math.max(2, Math.floor(n * Math.min(1, (reduce ? 1 : p) / 0.8)));
  var grad = ctx.createLinearGradient(0, 0, w, 0); grad.addColorStop(0, '#3f8f55'); grad.addColorStop(0.5, '#86d98f'); grad.addColorStop(1, '#c4f2b8');
  function line(style, width) { ctx.strokeStyle = style; ctx.lineWidth = width; ctx.beginPath();
    for (var k = 0; k < upto; k++) { var x = k / (n - 1) * w; k ? ctx.lineTo(x, tracePts[k]) : ctx.moveTo(x, tracePts[k]); } ctx.stroke(); }
  ctx.globalAlpha = 0.22; line(grad, 5); ctx.globalAlpha = 1; line(grad, 1.4);
  var hx = (upto - 1) / (n - 1) * w; ctx.fillStyle = '#f6e7d7'; ctx.beginPath(); ctx.arc(hx, tracePts[upto - 1], 3, 0, Math.PI * 2); ctx.fill();
  if (upto > n * 0.63) {
    var px = 0.62 * w; ctx.strokeStyle = 'rgba(246,231,215,0.4)'; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(px + 0.5, 8); ctx.lineTo(px + 0.5, h - 8); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#f6e7d7'; ctx.font = '12px "JetBrains Mono", monospace'; ctx.fillText('S-box output leaks here', Math.max(8, Math.min(px + 8, w - 180)), 22);
  }
}

/* ---------- windows: the command types, then the window opens ---------- */
document.documentElement.classList.add('js');
function openWin(sec, fast) {
  if (sec.dataset.opened) return; sec.dataset.opened = '1';
  var pr = sec.querySelector('.prompt'), w = sec.querySelector('.win');
  var cmd = pr.dataset.cmd || '', out = pr.dataset.out || '';
  pr.innerHTML = '<span class="ps">george@kali:~$</span> <span class="c"></span><span class="caret"></span><span class="out">' + out + '</span>';
  var c = pr.querySelector('.c');
  if (reduce || fast === 'now') { c.textContent = cmd; pr.classList.add('done'); w.classList.remove('closed'); return; }
  var i = 0, speed = fast ? 12 : 36;
  (function tick() {
    if (i < cmd.length) { c.textContent += cmd[i++]; setTimeout(tick, speed + (fast ? 0 : Math.random() * 28)); return; }
    setTimeout(function () { pr.classList.add('done'); w.classList.remove('closed'); }, fast ? 60 : 200);
  })();
}
var winSecs = Array.prototype.slice.call(document.querySelectorAll('section.in'));
function checkWins() {
  var vh = window.innerHeight;
  winSecs.forEach(function (s) { if (s.dataset.opened) return; var r = s.getBoundingClientRect(); if (r.top < vh * 0.85 && r.bottom > 0) openWin(s, r.top < vh * 0.2); });
}

/* ---------- boot: type man george ---------- */
(function () {
  var d = new Date(), days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], mons = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var hh = String(d.getHours()).padStart(2, '0'), mm = String(d.getMinutes()).padStart(2, '0');
  document.getElementById('lastlogin').textContent = 'Last login: ' + days[d.getDay()] + ' ' + mons[d.getMonth()] + ' ' + d.getDate() + ' ' + hh + ':' + mm + ' from 10.10.14.7';
  if (reduce) return;
  document.documentElement.classList.add('js-boot');
  var typed = document.getElementById('typed'), page = document.getElementById('manpage'), text = typed.textContent, t = 250;
  typed.textContent = '';
  document.querySelectorAll('.bootterm .pre').forEach(function (e) { setTimeout(function () { e.classList.add('on'); }, t); t += 220; });
  setTimeout(function () { document.querySelector('.bootterm .cmdl').classList.add('on'); }, t); t += 250;
  text.split('').forEach(function (ch, i) { setTimeout(function () { typed.textContent += ch; }, t + i * 70); });
  setTimeout(function () { page.classList.add('on'); }, t + text.length * 70 + 250);
})();

/* ---------- the closing shell, with a three-flag CTF ---------- */
(function () {
  var out = document.getElementById('out'), form = document.getElementById('sh'), input = document.getElementById('cmd'), ps = document.getElementById('ps');
  var mode = null, msg = {}, hist = [], hi = 0;
  var FLAGS = ['349d1dade71e8fcaa47706634f03843d949da8ad0b4291032015c8e304f3e832', '1897ff321be62cdd99742142a82de1ad2d085976ba9b5e28de8bbfc723b5f1ac', '55ecee237ec8d95ea879248d622d0cecb747cebc394206126103250e5a94577b'];
  var got = [false, false, false];
  try { got = JSON.parse(localStorage.getItem('gn-ctf')) || got; } catch (e) {}
  function save() { try { localStorage.setItem('gn-ctf', JSON.stringify(got)); } catch (e) {} }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function print(html) { var d = document.createElement('div'); d.innerHTML = html; out.appendChild(d); out.scrollTop = out.scrollHeight; }
  function prompt(label) { ps.textContent = label; input.value = ''; }
  function rot13(s) { return s.replace(/[a-z]/gi, function (c) { var b = c <= 'Z' ? 65 : 97; return String.fromCharCode((c.charCodeAt(0) - b + 13) % 26 + b); }); }
  async function sha(s) { var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join(''); }
  function score() { return got.filter(Boolean).length; }
  var files = {
    'about.txt': 'Cyber security MSc student at Radboud University. Thesis at Bureau Veritas Cybersecurity.\nI like learning how things break, and then how to catch it when they do.',
    '.notes': 'reminder to self, encoded so nobody reads it over my shoulder:\nSYNT{ebg13_vf_abg_rapelcgvba}'
  };
  var cmds = {
    help: function () { print('<span class="w">./contact.sh</span>  write to me\n<span class="w">whoami</span>        who this is\n<span class="w">ls</span>            list files\n<span class="w">cat</span> FILE      print a file\n<span class="w">ctf</span>           a small capture the flag\n<span class="w">clear</span>         clear the screen'); },
    whoami: function () { print('george: cyber security MSc student at Radboud University, Nijmegen.\nI learn how attacks work so I know how to catch them, from web apps down to firmware.'); },
    ls: function (a) {
      if (a[0] && a[0].replace(/\/$/, '') === 'links') return print('<a href="https://linkedin.com/in/george-nadejde" target="_blank" rel="noopener">linkedin</a>  <a href="https://github.com/georgenadejde" target="_blank" rel="noopener">github</a>  <a href="https://tryhackme.com/p/0x6ung3r" target="_blank" rel="noopener">tryhackme</a>');
      print(a.indexOf('-a') > -1 || a.indexOf('-la') > -1 ? '.  ..  <span class="w">.notes</span>  about.txt  cv.pdf  links/' : 'about.txt  cv.pdf  links/');
    },
    cat: function (a) {
      var f = (a[0] || '').replace(/^\.\//, '');
      if (!f) return print('<span class="er">cat: which file?</span>');
      if (f === 'cv.pdf') return print('cv.pdf is being updated. Until then, find me on <a href="https://linkedin.com/in/george-nadejde" target="_blank" rel="noopener">LinkedIn</a>.');
      if (f === 'links' || f === 'links/') return print('<span class="er">cat: links/: Is a directory</span>, try ls links');
      if (f === 'flag.txt') return print('<span class="er">cat: flag.txt: Permission denied</span>, nice try. type ctf for hints');
      if (files[f]) return print(esc(files[f]));
      print('<span class="er">cat: ' + esc(f) + ': No such file or directory</span>');
    },
    ctf: function () {
      print('<span class="w">three flags, format FLAG{...}</span>  ' + score() + '/3 found\n' +
        (got[0] ? '<span class="ok">[x]</span>' : '[ ]') + ' 1. recon starts where the browser does not look\n' +
        (got[1] ? '<span class="ok">[x]</span>' : '[ ]') + ' 2. hidden files are only hidden from ls\n' +
        (got[2] ? '<span class="ok">[x]</span>' : '[ ]') + ' 3. something on this host listens on a port nobody checks\n' +
        'tools: <span class="w">rot13</span> TEXT, <span class="w">base64 -d</span> TEXT, <span class="w">nmap</span> HOST, <span class="w">nc</span> HOST PORT\nanswer with <span class="w">submit</span> FLAG{...}');
    },
    rot13: function (a) { print(esc(rot13(a.join(' ')))); },
    base64: function (a) {
      if (a[0] !== '-d') return print('usage: base64 -d TEXT');
      try { print(esc(atob(a.slice(1).join('')))); } catch (e) { print('<span class="er">base64: invalid input</span>'); }
    },
    nmap: function (a) {
      var h = a.filter(function (x) { return x[0] !== '-'; })[0];
      if (!h) return print('usage: nmap HOST');
      if (!/^(localhost|127\.0\.0\.1|george)/.test(h)) return print('<span class="er">keep it on this host: try nmap localhost</span>');
      var full = a.some(function (x) { return x === '-p-' || /^-p1337/.test(x); });
      print('PORT      STATE  SERVICE\n22/tcp    open   ssh\n80/tcp    open   http' + (full ? '\n1337/tcp  open   unknown' : '\n\n<span class="er">998 ports not shown.</span> only the common ones were scanned.'));
    },
    nc: function (a) {
      if (a[1] === '1337') return print('connected.\nyou checked every port. here you go: FLAG{check_every_port}');
      if (a[1]) return print('<span class="er">nc: connection refused</span>');
      print('usage: nc HOST PORT');
    },
    submit: async function (a) {
      var f = a.join(' ').trim(), h = await sha(f), i = FLAGS.indexOf(h);
      if (i < 0) return print('<span class="er">wrong flag</span>');
      if (got[i]) return print('already found that one. ' + score() + '/3');
      got[i] = true; save();
      if (score() < 3) return print('<span class="ok">correct.</span> ' + score() + '/3 flags');
      print('<span class="ok">3/3. All flags found.</span>\nSay "flags 3/3" when you write to me with ./contact.sh. I will know you read the source.');
    },
    clear: function () { out.innerHTML = ''; },
    './contact.sh': function () { mode = 'name'; msg = {}; print('<span class="ok">contact.sh</span>: three questions, press Enter after each.'); prompt('name:'); },
    sudo: function () { print('<span class="er">george is not in the sudoers file. This incident will be reported.</span>'); },
    rm: function () { print('<span class="er">rm: refusing to remove that. it took a while to build.</span>'); },
    exit: function () { print('logout\nand back. there is still ./contact.sh to run.'); }
  };
  function run(line) {
    var v = line.trim();
    if (mode) {
      print('<span class="ps">' + esc(ps.textContent) + '</span> ' + esc(v));
      if (mode === 'name') { if (!v) return print('<span class="er">write your name</span>'); msg.name = v; mode = 'email'; return prompt('email:'); }
      if (mode === 'email') { if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return print('<span class="er">write an email address with an @, like name@example.com</span>'); msg.email = v; mode = 'message'; return prompt('message:'); }
      if (mode === 'message') { if (!v) return print('<span class="er">write what you would like to talk about</span>'); msg.message = v; mode = 'confirm'; return prompt('send it? (y/n)'); }
      if (mode === 'confirm') { mode = null; prompt('george@kali:~$');
        if (/^y/i.test(v)) {
          print('sending...');
          fetch('https://formspree.io/f/mnjodbwo', { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: msg.name, email: msg.email, message: msg.message, _subject: 'Portfolio message from ' + msg.name }) })
            .then(function (r) {
              if (r.ok) return print('<span class="ok">sent.</span> Thanks, ' + esc(msg.name) + '. I will reply by email.');
              // Formspree refuses script submissions while its captcha is on; a plain form post goes through the captcha page instead.
              print('one more step: confirm you are human on the next page.');
              var f = document.createElement('form'); f.method = 'POST'; f.action = 'https://formspree.io/f/mnjodbwo';
              ['name', 'email', 'message'].forEach(function (k) { var i = document.createElement('input'); i.type = 'hidden'; i.name = k; i.value = msg[k]; f.appendChild(i); });
              var s = document.createElement('input'); s.type = 'hidden'; s.name = '_subject'; s.value = 'Portfolio message from ' + msg.name; f.appendChild(s);
              document.body.appendChild(f); setTimeout(function () { f.submit(); }, 1200);
            })
            .catch(function () { print('<span class="er">could not reach the mail service.</span> Message me on <a class="lnk" href="https://linkedin.com/in/george-nadejde" target="_blank" rel="noopener">LinkedIn</a> instead.'); });
          return;
        }
        return print('cancelled, nothing sent.'); }
    }
    print('<span class="ps">george@kali:~$</span> ' + esc(v));
    if (!v) return;
    hist.push(v); hi = hist.length;
    var parts = v.split(/\s+/), name = parts[0], args = parts.slice(1);
    if (cmds[v]) return cmds[v](args);
    if (cmds[name]) return cmds[name](args);
    print('<span class="er">' + esc(name) + ': command not found</span>, try help');
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); run(input.value); input.value = ''; });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowUp' && hist.length && !mode) { hi = Math.max(0, hi - 1); input.value = hist[hi]; e.preventDefault(); }
    if (e.key === 'ArrowDown' && hist.length && !mode) { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ''; e.preventDefault(); }
  });
  document.querySelectorAll('.sugg button').forEach(function (b) { b.addEventListener('click', function () { if (mode) { mode = null; prompt('george@kali:~$'); } run(b.dataset.c); input.focus({ preventScroll: true }); }); });
  document.getElementById('cvbtn').addEventListener('click', function () { run('cat cv.pdf'); });
  print('Welcome. Type <span class="w">help</span>, or <span class="w">./contact.sh</span> to write to me.' + (score() ? '\nctf progress: ' + score() + '/3' : ''));
})();

/* ---------- nav and keys ---------- */
(function () {
  var b = document.getElementById('menu'), l = document.getElementById('links');
  b.addEventListener('click', function () { b.setAttribute('aria-expanded', l.classList.toggle('open')); });
  l.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { l.classList.remove('open'); }); });
  var order = ['boot', 'thesis', 'forensics', 'hardware', 'stack', 'record', 'projects', 'chains', 'contact'];
  document.addEventListener('keydown', function (e) {
    if (/INPUT|TEXTAREA/.test(document.activeElement.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[0-8]$/.test(e.key)) { var t = document.getElementById(order[+e.key]); if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  });
})();
if (document.fonts) document.fonts.ready.then(function () { traceP = -1; sizeTrack(); request(); });
sizeTrack(); frame();

(() => {
  const d = document.documentElement, b = document.getElementById('themeToggle');
  const label = () => { const l = d.dataset.theme === 'light'; b.textContent = l ? 'dark mode' : 'light mode'; b.setAttribute('aria-pressed', l); };
  b.addEventListener('click', () => {
    if (d.dataset.theme === 'light') delete d.dataset.theme; else d.dataset.theme = 'light';
    try { localStorage.setItem('theme', d.dataset.theme || 'dark'); } catch (e) {}
    label();
  });
  label();
})();
