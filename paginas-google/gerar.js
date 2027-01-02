// Robô do GitHub: lê a planilha do site e reescreve as páginas por área, o sitemap e a lista de links do rodapé.
// Uma área ganha página sozinha quando chega a MIN negócios. Depois de criada, continua enquanto tiver alguém.
const fs=require("fs"),path=require("path"),A=require("../areas.js"),G=require("./paginas.js"),MIN=3;
// 02/01/2027: nomes no mesmo padrão do site
function _nomeP(t){t=String(t||"").replace(/\s+/g," ").trim();const so=t.replace(/[^A-Za-zÀ-ÿ]/g,""),G=so.length>3&&so===so.toUpperCase();return t.split(" ").map((w,i)=>w.replace(/[A-Za-zÀ-ÿ]+/g,(p,pos)=>{if(/^(bcn|br|dj|ong|usa|uk|eua|rsc|ga)$/i.test(p))return p.toUpperCase();const l=p.toLowerCase();if(i&&/^(de|da|do|das|dos|e|em|no|na|nos|nas|para|pra|com|del|la|el|y|by|i)$/.test(l))return l;if(pos&&/['’]/.test(w[pos-1]))return G&&p.length===1?l:(G?l[0].toUpperCase()+l.slice(1):p);if(!G&&/[A-ZÀ-Þ]/.test(p.slice(1)))return p;return l[0].toUpperCase()+l.slice(1)})).join(" ")}
const raiz=process.argv[2]||".",arq=process.argv[3];
const URLCSV=fs.readFileSync(path.join(__dirname,"..","areas.js"),"utf8").match(/fetch\("(https:\/\/docs[^"]+)&t="/)[1];
(async()=>{let csv;if(arq)csv=fs.readFileSync(arq,"utf8");else{const r=await fetch(URLCSV+"&t="+Date.now());if(!r.ok)throw Error("planilha "+r.status);csv=await r.text()}
 const N={tudo:A.todos(csv)},L={};if(N.tudo<10)throw Error("lista curta demais ("+N.tudo+"): não mexi em nada");
 const tem=k=>fs.existsSync(path.join(raiz,G.P[k].u+".html"));
 for(const k in G.P){L[k]=A.lista(csv,k).sort((a,b)=>(b.ok?1:0)-(a.ok?1:0));L[k].forEach(x=>x.n=_nomeP(x.n));N[k]=L[k].length}
 const on=N._on=Object.keys(G.P).filter(k=>N[k]>=MIN||(N[k]&&tem(k)));
 for(const k in G.P){if(on.includes(k)||tem(k))fs.writeFileSync(path.join(raiz,G.P[k].u+".html"),G.pagina(k,L[k],false,N));console.log(on.includes(k)?"PAGINA":"  -   ",k,N[k])}
 fs.writeFileSync(path.join(raiz,"areas-google.json"),JSON.stringify(on.map(k=>[G.P[k].u,G.P[k].m])));
 const us=["",...on.map(k=>G.P[k].u),"grupos","cadastro"];
 fs.writeFileSync(path.join(raiz,"sitemap.xml"),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+us.map(u=>"<url><loc>"+G.S+u+"</loc></url>").join("\n")+"\n</urlset>\n");
})().catch(e=>{console.error(e.message);process.exit(1)});
