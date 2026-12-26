const fs=require('fs'),path=require('path');
const {reduzirFoto}=require('C:/projetos/ggminis-api/src/services/imagem.js');
const src=process.argv[2],dst=process.argv[3];
(async()=>{let a=0,b=0,n=0;for(const f of fs.readdirSync(src)){
 const buf=fs.readFileSync(path.join(src,f));const r=await reduzirFoto({buffer:buf});
 fs.writeFileSync(path.join(dst,f.replace(/\.[^.]+$/,'')+'.webp'),r.buffer);a+=buf.length;b+=r.buffer.length;n++;}
 console.log(n,'fotos',(a/1e6).toFixed(0)+'MB ->',(b/1e6).toFixed(0)+'MB');})();
