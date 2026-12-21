import*as fs from'fs';
const A=[1,8193,20,14342,27,4102,30,8194,31,4102,32,6150,33,4102,34,4098,39,32258,40,4102,41,4102,44,12294,45,2050,46,7174,47,2050,48,4098,49,32262,51,6150,52,8194,55,24582,56,4098,60,14342,61,4102,64,14342,65,2050,66,6150,81,12294,82,14342,84,12294,86,24582,90,8198,91,8198,92,12294,94,4102,212,4103,234,10247,254,4103,351,4099,353,7175,380,4103,420,4099,852,2051,886,6151,966,4103,971,6151,972,6151];
const T=new Int32Array(1000);
for(let i=0;i<A.length;i+=2)T[A[i]]=A[i+1];
function extOk(b,t,e){
 let c=b[t]|32,m;
 if(c===35||c===120)m=t+1;
 else if(c===101&&t+2<e&&(b[t+1]|32)===120&&(b[t+2]|32)===116){
  m=t+3;
  if(m<e&&b[m]===46)m++;
  else if(t+8<e&&(b[t+3]|32)===101&&(b[t+4]|32)===110&&(b[t+5]|32)===115&&(b[t+6]|32)===105&&(b[t+7]|32)===111&&(b[t+8]|32)===110)m=t+9;
 }else return 0;
 while(m<e&&(b[m]===32||b[m]===9))m++;
 let k=0;
 while(m<e&&b[m]>=48&&b[m]<=57){m++;k++}
 if(k<1||k>6)return 0;
 while(m<e&&(b[m]===32||b[m]===9))m++;
 return m===e;
}
const dir=process.env.MAKEFUN_INPUT_DIR||'/input';
const odir=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const name=fs.readdirSync(dir)[0];
const b=fs.readFileSync(dir+'/'+name);
const out=Buffer.allocUnsafe(b.length*8+16);
const d=new Uint8Array(128);
let i=0,o=0;
const n=b.length;
while(i<n){
 let dc=0,plus=0,bad=0;
 while(i<n){
  const c=b[i];
  if(c===10){i++;break}
  if(c>=48&&c<=57){d[dc++]=c;i++;continue}
  if(c===32||c===9||c===45||c===46||c===47||c===40||c===41){i++;continue}
  if(c===43){if(plus||dc)bad=1;plus=1;i++;continue}
  if(c===13&&i+1<n&&b[i+1]===10){i+=2;break}
  if((c>=65&&c<=90)||(c>=97&&c<=122)||c===35){
   const t=i;
   while(i<n&&b[i]!==10)i++;
   let e=i;
   if(e>t&&b[e-1]===13)e--;
   if(!extOk(b,t,e))bad=1;
   if(i<n)i++;
   break;
  }
  bad=1;
  while(i<n&&b[i]!==10)i++;
  if(i<n)i++;
  break;
 }
 let done=0;
 if(!bad&&dc){
  let s=0;
  if(!plus){
   if(dc>=2&&d[0]===48&&d[1]===48)s=2;
   else if(dc>=3&&d[0]===48&&d[1]===49&&d[2]===49)s=3;
   else if(d[0]===48)bad=1;
   else if(dc===10&&d[0]>=50){
    out[o++]=43;out[o++]=49;
    for(let k=0;k<10;k++)out[o++]=d[k];
    out[o++]=10;done=1;
   }
  }
  if(!bad&&!done){
   const a=d[s]-48;
   let info=0;
   if(s<dc&&a){
    if(a===1)info=T[1];
    else{
     if(dc-s>=3)info=T[a*100+(d[s+1]-48)*10+d[s+2]-48];
     if(!info&&dc-s>=2)info=T[a*10+d[s+1]-48];
    }
   }
   if(info){
    const L=info&3;
    let p=s+L,r=dc-p;
    if((info&4)&&r>0&&d[p]===48){p++;r--}
    if(r>=6&&r<=11&&((info>>3)>>r&1)&&!(d[p]===48&&!(d[s]===51&&d[s+1]===57))&&!(a===1&&d[p]<50)){
     out[o++]=43;
     for(let k=s;k<s+L;k++)out[o++]=d[k];
     for(let k=p;k<dc;k++)out[o++]=d[k];
     out[o++]=10;done=1;
    }
   }
  }
 }
 if(!done){
  out[o++]=73;out[o++]=78;out[o++]=86;out[o++]=65;
  out[o++]=76;out[o++]=73;out[o++]=68;out[o++]=10;
 }
}
fs.writeFileSync(odir+'/'+name.slice(0,-2)+'out',out.subarray(0,o));
