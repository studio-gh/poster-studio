import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
const root=resolve(process.cwd());
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml",".png":"image/png"};
const server=createServer(async(req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);const file=resolve(root,"."+pathname);if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403);return res.end("Forbidden")}const target=pathname.endsWith("/")?resolve(file,"index.html"):file;const data=await readFile(target);res.writeHead(200,{"Content-Type":types[extname(target)]||"application/octet-stream","Cache-Control":"no-store"});res.end(data)}catch{res.writeHead(404);res.end("Not found")}});
const port=Number(process.env.PORT||8800);server.listen(port,"127.0.0.1",()=>console.log(`Poster Studio running at http://127.0.0.1:${port}`));