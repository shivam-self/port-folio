import {writeFileSync} from 'node:fs'

const github = 'https://github.com/shivam-self'
const linkedin = 'https://www.linkedin.com/in/shivam-gupta-bb1767304/'
const medium = ''
const external = (label,url) => `<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`
const socials = [external('GitHub',github),external('LinkedIn',linkedin), medium && external('Medium',medium)].join('')
const projects = [
  ['ResolvAI','resolv','AI helpdesk','I built a voice and text helpdesk that masks personal information before routing tickets. Hybrid search and reranking cut resolution time by 40%.','LangGraph,FastAPI,LiveKit','ResolvAI-2','https://ai-ticketing-frontend-rmla.onrender.com/'],
  ['Scribble','scribble2','Multiplayer drawing','I built the game server, from player sign-up and room creation to live chat. A request queue handles bursts of activity, with PostgreSQL reads under 10 ms.','Node.js,Socket.IO,PostgreSQL','scribble'],
  ['Document Q&A','rag','AI search','I adapted Chitral Puthran’s LangGraph project for the browser. Ask a question about a public document and inspect the passages behind the answer.','Python,LangGraph,FLAN-T5','advanced-rag-langgraph','https://shivam-advanced-rag-langgraph.vercel.app/'],
  ['LinkUp','linkup','Video meetings','A personal meeting app for starting a call, scheduling a session or joining a room with a link. The dashboard keeps upcoming meetings and recordings together.','Video,Real-time communication','link-Up','https://link-up-d1sp.vercel.app/']
]
function grid(items) {
  return '<div class="grid">'+items.map(([name,img,type,description,tech,repo,url])=>`
    <article>
      <a class="cover ${img}" href="${url || github+'/'+repo}" target="_blank" rel="noopener"><img src="${img}.png" alt="${name} — ${type}"></a>
      <h3>${name}</h3>
      <p>${description}</p>
      <div class="tags">${tech.split(',').map(t=>'<span>'+t+'</span>').join('')}</div>
      <div class="links">${url ? external('Live demo',url) : ''}${external('GitHub',github+'/'+repo)}</div>
    </article>`).join('')+'</div>'
}
const jobs = [
  ['Oct 2026 – Present','VoiceDots','AI Intern','Remote','I build conversational voice agents with Gemini and WebSockets, including a talking avatar that connects to multiple agents. I added session limits and automatic failover for concurrent calls. Debugging the voice pipeline improved responsiveness by 20%.'],
  ['Apr – Oct 2026','SMC','AI Intern','Remote','I built the Chess ERP and admin panel, including Google sign-in and a chatbot that helps students find classroom information. Lazy loading and caching across 25+ APIs brought dashboard load time down from 5.1 to 1.2 seconds.'],
  ['Sep 2025 – Mar 2026','Medzillo','Backend Developer Intern','Remote','I supported a healthcare platform with over 1,000 active users. I added instant notifications with Socket.IO, cached frequent requests in Redis and managed deployments on Railway.'],
  ['Jul 2024 – Jul 2025','Computer Society of India','Backend Developer Intern','On-site','I worked with the CSI team on Hola, a social app built with the MERN stack and machine learning. Moving API work into microservices improved response times by 25%.']
]
const rows = values=> values.map(([key,value])=>`<div class="row"><strong>${key}</strong><div>${value}</div></div>`).join('')
const download = '<a class="btn" href="resume.html">View résumé</a>'
const pages = {
  Home:`<section class="hero">
    <div class="intro">
      <small><i></i> AI Intern at VoiceDots</small>
      <h1>Shivam Gupta<span>.</span></h1>
      <h2>AI &amp; Backend Developer</h2>
      <p>I build real-time voice agents, search systems and the APIs that power them.</p>
      <div class="actions"><a class="btn primary" href="projects.html">View projects <b>→</b></a>${download}</div>
      <div class="links social">${socials}</div>
    </div>
    <canvas aria-hidden="true"></canvas>
  </section>
  <section><div class="heading"><h2>Selected projects</h2><a href="projects.html">All projects →</a></div>${grid(projects.slice(0,2))}</section>`,
  Projects:`<section><div class="heading"><h1>Projects</h1>${external('GitHub',github+'?tab=repositories')}</div>${grid(projects)}</section>`,
  Experience:`<section><h1>Experience</h1>${rows(jobs.map(([date,company,role,place,summary])=>[date,`<h3>${company}</h3><small>${role} · ${place}</small><p>${summary}</p>`]))}</section>`,
  About:`<section class="bio"><div><h1>About me</h1><p>I’m Shivam, a computer science student at Ajay Kumar Garg Engineering College in Ghaziabad. I’m studying AI and machine learning as part of my B.Tech (2023–2027).</p>
  <p>My favorite problems involve timing. How quickly can a voice agent reply? Can a dashboard load while two dozen APIs are still working? Those questions have shaped my work at VoiceDots and SMC.</p>
  <p>I’ve solved 500+ algorithm problems across coding platforms and helped organize Cine 24 and CodeShell ’24 at AKGEC.</p>
  <div class="actions">${download}${external('LeetCode','https://leetcode.com/u/shivamgupta123/')}</div></div><img src="shivam1.png" alt="Shivam Gupta"></section>
  <section><h2>Technical skills</h2>${rows([
    ['Languages','Python, JavaScript, TypeScript, SQL, C++, HTML, CSS'],
    ['AI & voice','LangGraph, LangChain, LiveKit, Gemini, Claude, Groq, retrieval-augmented generation, multi-agent systems'],
    ['Backend','FastAPI, Node.js, Express, Prisma, Socket.IO, WebSockets, microservices'],
    ['Data','PostgreSQL, MySQL, MongoDB, Neon, Redis'],
    ['Infrastructure','Docker, AWS S3 and EC2, Google Cloud, Git, GitHub']
  ])}</section>`,
  Contact:`<section><h1>Let’s talk.</h1><p>For opportunities, project questions or collaborations, send me a message on LinkedIn.</p><a class="email" href="${linkedin}">Connect on LinkedIn ↗</a><div class="links">${external('Explore my GitHub',github)}</div></section>`
}
writeFileSync('resume.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Shivam Gupta | Résumé</title>
<style>body{max-width:760px;margin:3em auto;padding:0 5%;font:16px/1.5 Arial;color:#182139}a{color:#175391}button{float:right;cursor:pointer;padding:8px}h2{border-bottom:1px solid #bac5d4}h3{margin-bottom:0}p{margin:6px 0}@media print{nav{display:none}body{font-size:10pt;margin:0;padding:0}h2,h3{margin:10px 0 0}}</style></head>
<body><nav><button onclick="window.print()">Print / Save PDF</button><a href="index.html">← Portfolio</a></nav><h1>Shivam Gupta</h1>AI &amp; Backend Developer · ${socials}
<h2>Education</h2>Ajay Kumar Garg Engineering College, Ghaziabad · B.Tech Computer Science (AI &amp; ML), 2023–2027
<h2>Experience</h2>${jobs.map(([date,company,role,place,summary])=>`<h3>${company} · ${role}</h3>${date} · ${place}<p>${summary}</p>`).join('')}
<h2>Projects</h2>${projects.slice(0,2).map(([name,img,type,description,tech,repo])=>`<h3>${external(name,github+'/'+repo)}</h3><p>${description}</p>`).join('')}
<h2>Skills</h2>Python, JavaScript, TypeScript, SQL, C++, LangGraph, LangChain, FastAPI, LiveKit, Node.js, PostgreSQL, Redis, MongoDB, Docker, AWS, Google Cloud</body></html>`)
const file = title=>title==='Home'?'index.html':title.toLowerCase()+'.html'
for(const [title,body] of Object.entries(pages)){
  const nav = Object.keys(pages).map(label=>`<a ${title===label?'aria-current="page"':''} href="${file(label)}">${label==='Contact'?'Let’s talk ↗':label}</a>`).join('')
  writeFileSync(file(title),`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title==='Home'?'Shivam Gupta | AI &amp; Backend Developer':title+' | Shivam Gupta'}</title>
<meta name="description" content="Shivam Gupta’s ${title.toLowerCase()} page. AI and backend development, real-time voice agents, document search and multiplayer systems.">
<link rel="icon" href="mark.svg"><link rel="stylesheet" href="style.css">
${title==='Home'?'<script defer src="signal.js"></script>':''}</head>
<body><header><a class="brand" href="index.html"><img src="mark.svg" alt="">Shivam Gupta</a><nav>${nav}</nav></header>
<main>${body}</main>
<footer><span>© 2026 Shivam Gupta</span><div class="links">${socials}</div></footer>
</body></html>`)
}
