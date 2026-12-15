f=require('fs');[p]=f.globSync('/inp*/*')
f.writeFileSync(`/out${p.slice(3,-2)}out`,`${f.readFileSync(p)}`.replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))