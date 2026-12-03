f=require("fs")
E=(a,o=E,b)=>[o]<2?o!=/^(.*),\1$/i.test([a,b]):a
E.__proto__.valueOf=E.call
S=x=>x.big?x:`${+x.toPrecision?.(15)||x}`.toUpperCase()
N=(l,p="=")=>l.filter?.(k=>t.match(k+`	[0-${p}]`)).reverse().map(V)||[l]
SUM=(l,x=0)=>eval(N(l).join`+`)+x
COUNT=(l,...x)=>N(l,9).length+x.filter(x=>+x).length
AVERAGE=l=>SUM(l)/COUNT(l)
MIN=l=>Math.min(...N(l))
MAX=l=>Math.max(...N(l))
IF=(c,...a)=>a.at(~E(c,...a))()
MATCH=(v,l,e=1)=>+l().findLast(k=>k<"B"&(V(k)==v|e&V(k)<=v)).slice(1)
INDEX=(l,r,c=1)=>+r?V(l.filter(k=>k==k[0]+r)[c-1]||F):W
VLOOKUP=(v,l,c,e)=>INDEX(l(),MATCH(v,l,e),c)
CONCAT=(a,b,c="")=>a.map?.(V).map(S).join("")||a+S(b())+c
LEFT=(x,n)=>x.slice(0,n)
RIGHT=(x,n=1)=>x.slice(-n)
LEN=x=>S(x).length
DATE=(y,m,d)=>y<1900?U:Date.UTC(y,m-1,d)/864e5+25569;[YEAR,MONTH,DAY]=[0,1,2].map(k=>x=>+new Date(0,0,x-1).toJSON().split(/\D/)[k])
TRUE=!(FALSE=!1)
V=k=>/N|I/.test(x=eval(`E(${t.match(k+"	['=]?(.*)")?.[1]||0})`))?D:x
for(d of f.globSync("/i*/*/*"))t=f.readFileSync(d)+"",`\\w+[a-z]$~"$&"
"FA~!"
[$]|"(\\d+%?)"~$1
TRUE&"~"TRUE
\\w"[*]2~"-W
\\^0~-U-0
,~,_=>
<>~,1,
([^<>_	])=~$1,0,
<"~!="
--|&~+
\\^~**
%~/100
(.)(\\d+):(.)(\\d+)~t.match(/^[$1-$3]\\d+/gm).filter(k=>k.slice(1)-$2>>>0<=$4-$2)
(?<=.)[A-Z]\\d+~V\`$&\``.replace(/(.+)~(.*)/g,(_,x,y)=>t=t.replace(RegExp(x,"gm"),y)),f.mkdirSync(d="/out"+d.slice(3,12)),t.replace(/.+(?=	=)/g,k=>{try{x=V(k);x=x.big?`"${x}"`:S(x)}catch(e){x="#"+"NAME? DIV/0! VALUE! REF! NUM! N/A CIRC!".split` `["DWFUtm".search((e+"")[16])+1]}f.appendFileSync(d+"values.txt",k+`	${x}
`)})