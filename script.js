const output = document.getElementById('terminalOutput');
const form = document.getElementById('terminalForm');
const input = document.getElementById('commandInput');
const terminal = document.getElementById('terminalWindow');
const history = [];
const bootLines = ['V1N1EX BIOS v2.6.12', 'CPU: OPERATOR CORE ................. OK', 'MEMORY TEST: 640K BASE / EXTENDED ... OK', 'STORAGE: PORTFOLIO_FS ............... MOUNTED', 'NETWORK: GITHUB NODE ................ LINKED', 'SECURITY: SANDBOX MODE .............. ENABLED', 'KERNEL: VINIX 6.12 .................. READY', 'STARTING GRAPHICAL TERMINAL ........ DONE'];
let historyIndex = 0;

const projects = [
  {name:'PHISHING SHIELD',type:'Python / Django / Scikit-learn / Cybersecurity',desc:'Final-year machine-learning cybersecurity system for classifying potentially malicious and legitimate URLs. Includes URL feature extraction, Random Forest classification, threat-intelligence heuristics, reporting and a security dashboard.',url:'https://github.com/V1n1eX/phishing-website-detector',tag:'FINAL YEAR PROJECT'},
  {name:'FAKE ONLINE TRANSACTION DETECTOR',type:'Python / Scikit-learn / Decision Trees',desc:'Classification project for identifying potentially fraudulent online transactions, including preprocessing, model evaluation and a web-based presentation.',url:'https://github.com/V1n1eX/Fake-Online-Transaction-Detection-Using-Decision-Trees',tag:'REPOSITORY'},
  {name:'CLOUD NOTES',type:'Web / Backend / Database',desc:'Web-based digital note management application focused on application functionality, user interaction and backend data management.',url:'https://github.com/V1n1eX/cloud-notes-web-app',tag:'REPOSITORY'},
  {name:'PUBLIC COMPLAINT REPORTER',type:'Kotlin / Android SDK',desc:'Native Android coursework application implementing mobile application logic and user-interface functionality.',url:'https://github.com/V1n1eX/MobileApp_Assignment1_VincentKondowe_BSC351',tag:'REPOSITORY'},
  {name:'BLOOD DONOR FINDER (BDF)',type:'Kotlin / Android SDK',desc:'Native Android application concept focused on connecting blood donation needs with potential donors.',url:'https://github.com/V1n1eX/-MobileApp-Assignment2-VincentKondowe_BSC351',tag:'REPOSITORY'},
  {name:'TOLINKS',type:'Web / Supabase / Hosting / Domain Management',desc:'Web hosting platform concept for hosting and managing custom websites and digital portfolio pages, with domain configuration and content management.',url:'https://tolinks.store',tag:'PLATFORM'},
  {name:'KUNOX AI CHATBOT',type:'Django / Python / Hugging Face / Ollama',desc:'Multilingual AI chatbot project exploring locally hosted language models, backend services, databases and conversational interfaces.',url:'https://github.com/V1n1eX',tag:'MORE ON GITHUB'},
  {name:'PASSWORD LAB',type:'HTML / CSS / JavaScript / Web Security',desc:'Browser-based password strength assessment tool with practical security feedback.',url:'https://v1n1ex.github.io/password-strength-assessment-tool/',tag:'LIVE DEMO'},
  {name:'INTELLIGENT STUDENT RECOMMENDATION SYSTEM',type:'Web / Intelligent Systems',desc:'Student-focused recommendation system exploring data-driven academic guidance.',url:'https://v1n1ex.github.io/intelligent-student-recommendation-system/',tag:'LIVE DEMO'},
  {name:'OPENVAS SECURITY LAB',type:'Linux / Greenbone / Vulnerability Assessment',desc:'Hands-on vulnerability assessment lab using Kali Linux and Metasploitable in a virtualized environment.',url:'https://v1n1ex.github.io/OpenVas-portifolio-/',tag:'LAB NOTES'}
];

const commands = {
  help: () => `<p class="success-line">AVAILABLE COMMANDS</p><p><span class="cmd-highlight">about</span>       — operator biography</p><p><span class="cmd-highlight">projects</span>    — inspect selected builds</p><p><span class="cmd-highlight">stack</span>       — tools & technologies</p><p><span class="cmd-highlight">experience</span>  — what I bring to a team</p><p><span class="cmd-highlight">contact</span>     — open communication channels</p><p><span class="cmd-highlight">github</span>      — open GitHub profile</p><p><span class="cmd-highlight">linkedin</span>   — open LinkedIn profile</p><p><span class="cmd-highlight">facebook</span>   — open Facebook profile</p><p><span class="cmd-highlight">instagram</span>  — open Instagram profile</p><p><span class="cmd-highlight">clear</span>       — clear terminal output</p><p><span class="cmd-highlight">whoami</span>      — identify current operator</p><p><span class="cmd-highlight">date</span>        — display local system date</p><p><span class="cmd-highlight">filesystem</span> — browse the virtual project tree</p><p><span class="cmd-highlight">cv</span>          — open operator CV module</p><p><span class="cmd-highlight">simulate</span>    — run safe cyber range demo</p>`,
  whoami: () => `<p class="success-line">VINCENT KONDOWE // V1N1EX</p><p>Computer Science Graduate. Software Developer. ICT Support.</p><p>Malawi-based builder with a bias toward learning by doing.</p>`,
  about: () => `<p class="success-line">OPERATOR PROFILE :: LOADED</p><p>I'm Vincent Kondowe, a Computer Science graduate who builds practical software and enjoys understanding how systems work beneath the surface.</p><p>My interests sit around software engineering, cybersecurity, machine learning, web development, systems administration and cloud technologies.</p><p>I believe in experimentation: build it, test it, break it, improve it. <span class="cmd-highlight">To live is to experiment.</span></p>`,
  projects: () => `<p class="success-line">SCANNING PROJECT DIRECTORY... ${projects.length} BUILDS FOUND</p>${projects.map((p,i)=>`<p class="project-entry"><span class="cmd-highlight">[${String(i+1).padStart(2,'0')}] ${p.name}</span> — ${p.type}<br>${p.desc}<br><a href="${p.url}" target="_blank" rel="noreferrer">↳ OPEN ${p.tag} ↗</a></p>`).join('')}`,
  stack: () => `<p class="success-line">TECHNICAL TOOLKIT :: ONLINE</p><p><span class="cmd-highlight">LANGUAGES</span>    Python · Kotlin · Java · C · C++ · JavaScript</p><p><span class="cmd-highlight">WEB / BACKEND</span> HTML5 · CSS3 · Django · Laravel · MySQL · SQLite · Supabase</p><p><span class="cmd-highlight">MOBILE</span>      Android SDK · Native Android · Kotlin</p><p><span class="cmd-highlight">AI / DATA</span>   Scikit-learn · Hugging Face · Ollama · ML classification</p><p><span class="cmd-highlight">SYSTEMS</span>     Windows · Linux · Networking · Hosting · Troubleshooting</p><p><span class="cmd-highlight">WORKFLOW</span>    Git · GitHub · VS Code · Deployment · Domain management</p>`,
  experience: () => `<p class="success-line">CAPABILITIES :: READY</p><p>• Software development and web application deployment</p><p>• Technical support, troubleshooting and systems administration</p><p>• Networking fundamentals and cybersecurity lab work</p><p>• Machine-learning project development and evaluation</p><p>• Teaching computer studies and translating technical ideas into practical steps</p><p>Computer Teacher — Lidoma (P.V.T) Secondary School Extension Program.</p><p>Teaching computer skills, providing user assistance, troubleshooting hardware/software and basic connectivity, and preparing practical learning materials.</p><p>Completed BSc Computer Science academic requirements in December 2026. Open to software development and ICT opportunities.</p>`,
  contact: () => `<p class="success-line">COMMUNICATION CHANNELS</p><p>GitHub: <a href="https://github.com/V1n1eX" target="_blank" rel="noopener noreferrer">github.com/V1n1eX ↗</a></p><p>LinkedIn: <a href="https://www.linkedin.com/in/vincent-kondowe-b82abb273/" target="_blank" rel="noopener noreferrer">linkedin.com/in/vincent-kondowe-b82abb273 ↗</a></p><p>Facebook: <a href="https://web.facebook.com/profile.php?id=100082489723777" target="_blank" rel="noopener noreferrer">Vincent Kondowe on Facebook ↗</a></p><p>Instagram: <a href="https://www.instagram.com/vincentkondowe/" target="_blank" rel="noopener noreferrer">instagram.com/vincentkondowe ↗</a></p><p>Email: <a href="mailto:vincentkondowe15@gmail.com">vincentkondowe15@gmail.com ↗</a></p><p>Phone: <a href="tel:+265886624561">+265 886 624 561</a> / <a href="tel:+265990319357">+265 990 319 357</a></p><p>Location: Malawi</p><p>Have a project, opportunity or interesting problem? Let's talk.</p>`,
  github: () => { window.open('https://github.com/V1n1eX','_blank','noopener'); return '<p class="success-line">Opening GitHub profile in a new tab...</p>'; },
  linkedin: () => { window.open('https://www.linkedin.com/in/vincent-kondowe-b82abb273/','_blank','noopener'); return '<p class="success-line">Opening LinkedIn profile in a new tab...</p>'; },
  facebook: () => { window.open('https://web.facebook.com/profile.php?id=100082489723777','_blank','noopener'); return '<p class="success-line">Opening Facebook profile in a new tab...</p>'; },
  instagram: () => { window.open('https://www.instagram.com/vincentkondowe/','_blank','noopener'); return '<p class="success-line">Opening Instagram profile in a new tab...</p>'; },
  filesystem: () => `<p class="success-line">V1N1EX:// ROOT DIRECTORY</p><p>drwxr-xr-x  /projects/</p><p>drwxr-xr-x  /security-labs/</p><p>drwxr-xr-x  /machine-learning/</p><p>drwxr-xr-x  /web-experiments/</p><p>drwxr-xr-x  /android/</p><p>-rw-r--r--  /operator/profile.txt</p><p>-rw-r--r--  /operator/cv.pdf <span class="success-line">[ AVAILABLE ]</span></p><p>Tip: type <span class="cmd-highlight">projects</span> to inspect the project directory.</p>`,
  cv: () => `<p class="success-line">OPERATOR DOSSIER :: READY</p><p>Vincent Kondowe — Computer Science Graduate | Software Developer | ICT Support.</p><p>Education, technical skills, 10 selected projects, teaching experience and professional development are documented.</p><p><a href="cv.pdf" download>↳ DOWNLOAD PROFESSIONAL CV (PDF) ↗</a></p><p class="muted-line">References are available upon request in this public-facing edition.</p>`,
  simulate: () => `<p class="success-line">SANDBOX SIMULATION :: SAFE MODE</p><p>[01] Scanning local demo environment... <span class="success-line">COMPLETE</span></p><p>[02] Enumerating exposed demo services... <span class="success-line">3 FOUND</span></p><p>[03] Checking sample headers... <span class="success-line">2 RECOMMENDATIONS</span></p><p>[04] Testing containment boundary... <span class="success-line">ISOLATED</span></p><p>RESULT: Simulation complete. This is a fictional, non-networked demonstration; no real systems were scanned or modified.</p>`,
  date: () => `<p>${new Date().toLocaleString(undefined,{dateStyle:'full',timeStyle:'medium'})}</p>`,
  clear: () => { output.innerHTML=''; return ''; }
};
function append(html){ output.insertAdjacentHTML('beforeend',html); output.scrollTop=output.scrollHeight; }
function run(raw){
  const value=raw.trim(); if(!value)return;
  append(`<p><span class="prompt-user">vincent@v1n1ex</span><span class="prompt-path">:~$</span> ${escapeHTML(value)}</p>`);
  const key=value.toLowerCase().split(/\s+/)[0];
  if(commands[key]) append(commands[key]());
  else append(`<p class="error-line">command not found: ${escapeHTML(value)}. Type <span class="cmd-highlight">help</span> to see available commands.</p>`);
  if(key!=='clear'){output.insertAdjacentHTML('beforeend','<p class="muted-line">—</p>');}
  output.scrollTop=output.scrollHeight;
}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
form.addEventListener('submit',e=>{e.preventDefault();const value=input.value; if(value.trim()){history.push(value);historyIndex=history.length;run(value);input.value='';}});
input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'){e.preventDefault();if(historyIndex>0)input.value=history[--historyIndex]||'';}if(e.key==='ArrowDown'){e.preventDefault();if(historyIndex<history.length-1)input.value=history[++historyIndex];else{historyIndex=history.length;input.value='';}}});
document.querySelectorAll('[data-command]').forEach(btn=>btn.addEventListener('click',()=>{const cmd=btn.dataset.command;run(cmd);input.focus();}));
document.getElementById('powerBtn').addEventListener('click',()=>{document.body.classList.toggle('power-off');document.getElementById('powerBtn').querySelector('.power-led').style.background=document.body.classList.contains('power-off')?'#704b43':'var(--green2)';});
function tick(){document.getElementById('clock').textContent=new Date().toLocaleTimeString();}tick();setInterval(tick,1000);
terminal.addEventListener('click',()=>input.focus());


// BIOS / POST startup sequence. Skip is always available.
(function bootSequence(){
  const screen=document.getElementById('bootScreen');
  const log=document.getElementById('bootLog');
  const bar=document.getElementById('bootProgress');
  const skip=document.getElementById('skipBoot');
  if(!screen||!log||!bar)return;
  let index=0, finished=false;
  const finish=()=>{if(finished)return;finished=true;screen.classList.add('boot-exit');document.body.classList.add('crt-flicker');setTimeout(()=>screen.remove(),650);};
  const step=()=>{if(finished)return;if(index<bootLines.length){const line=document.createElement('p');line.textContent='[ OK ] '+bootLines[index++];log.appendChild(line);bar.style.width=(index/bootLines.length*100)+'%';setTimeout(step,230);}else{const ready=document.createElement('p');ready.className='boot-ready';ready.textContent='SYSTEM READY // WELCOME, OPERATOR';log.appendChild(ready);setTimeout(finish,650);}};
  skip.addEventListener('click',finish);
  setTimeout(step,250);
})();
