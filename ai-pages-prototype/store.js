const K='clarity-ai-pages/',read=k=>{try{return JSON.parse(localStorage.getItem(K+k))}catch{return null}},mem={};
export const get=id=>read('p/'+id)??mem[id]??null;
export const put=p=>{mem[p.id]=p;try{localStorage.setItem(K+'p/'+p.id,JSON.stringify(p));return true}catch{return false}};
export const drop=id=>{delete mem[id];try{localStorage.removeItem(K+'p/'+id);localStorage.removeItem(K+'e/'+id)}catch{}};
export const all=()=>{const o={...mem};try{for(const k of Object.keys(localStorage))if(k.startsWith(K+'p/')){const p=read(k.slice(K.length));if(p)o[p.id]=p}}catch{}return Object.values(o).sort((a,b)=>b.at-a.at)};
export const events=id=>read('e/'+id)||[];
export const addEvent=(id,what,detail)=>{const e=events(id);e.push({at:Date.now(),what,detail});try{localStorage.setItem(K+'e/'+id,JSON.stringify(e.slice(-300)))}catch{}};
export const eventKey=id=>K+'e/'+id;
