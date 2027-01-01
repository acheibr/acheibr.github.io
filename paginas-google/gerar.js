// Robô do GitHub: lê a planilha do site e reescreve as páginas por área e o sitemap.
const fs=require("fs"),path=require("path"),A=require("../areas.js"),G=require("./paginas.js");
const raiz=process.argv[2]||".",arq=process.argv[3];
const URLCSV=fs.readFileSync(path.join(__dirname,"..","areas.js"),"utf8").match(/fetch\("(https:\/\/docs[^"]+)&t="/)[1];
(async()=>{let csv;if(arq)csv=fs.readFileSync(arq,"utf8");else{const r=await fetch(URLCSV+"&t="+Date.now());if(!r.ok)throw Error("planilha "+r.status);csv=await r.text()}
 const L={};let tot=0;for(const k in G.P){L[k]=A.lista(csv,k).sort((a,b)=>(b.ok?1:0)-(a.ok?1:0));tot+=L[k].length}
 if(tot<10)throw Error("lista curta demais ("+tot+"): não mexi em nada");
 const N={tudo:A.todos(csv)};for(const k in G.P)N[k]=L[k].length;
 for(const k in G.P){if(!L[k].length){console.log(k,"vazia, fica como está");continue}fs.writeFileSync(path.join(raiz,G.P[k].u+".html"),G.pagina(k,L[k],false,N));console.log(k,L[k].length)}
 /*n*/const us=["",...Object.values(G.P).map(p=>p.u),"grupos","cadastro"];
 fs.writeFileSync(path.join(raiz,"sitemap.xml"),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+us.map(u=>"<url><loc>"+G.S+u+"</loc></url>").join("\n")+"\n</urlset>\n");
})().catch(e=>{console.error(e.message);process.exit(1)});
