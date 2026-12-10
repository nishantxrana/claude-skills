SCN.forEach(s=>{if([7,9,121].includes(s.s)&&!s.w)s.post={L:[960,380],R:.22,BLM:.55};if([1,5,119].includes(s.s))s.post={L:[1500,300],R:.12,BLM:.6}});
POSTCFG=(k,t)=>SCN[k].post||{BLM:.5};
