import fs from"fs"
let{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,f=fs.readdirSync(i)[0],s=(fs.readFileSync(i+"/"+f)+"").split("\n"),k=r=>r.split("\t")[1].replace(/\d+/g,d=>d.padStart(99,0));s.pop()
s.sort((a,b)=>(k(a)>k(b))-(k(a)<k(b)))
fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+"/"+f.slice(0,-2)+"out",s.join("\n")+"\n")