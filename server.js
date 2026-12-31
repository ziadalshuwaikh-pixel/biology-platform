const http=require('http'),fs=require('fs'),path=require('path');
const PORT=3000,root=__dirname;
http.createServer((req,res)=>{
let p=decodeURIComponent(req.url.split('?')[0]);
if(p==='/')p='/index.html';
else if(!path.extname(p)&&fs.existsSync(path.join(root,p+'.html')))p+='.html';
const f=path.join(root,p);
if(!f.startsWith(root)){res.writeHead(403);return res.end();}
if(!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);return res.end('404');}
const m={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'};
res.writeHead(200,{'Content-Type':m[path.extname(f).toLowerCase()]||'application/octet-stream'});
fs.createReadStream(f).pipe(res);
}).listen(PORT,()=>console.log('READY http://localhost:'+PORT));
