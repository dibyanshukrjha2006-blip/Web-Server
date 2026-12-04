const http=require('http');
const path=require('path');
const fs=require('fs');
const port=3000;
const server=http.createServer((req,resp)=>{
    const filePath=path.join(__dirname,req.url==="/"?"index.html":req.url);
    const extName=String(path.extname(filePath)).toLowerCase();
    const mime={
        '.html':'text/html',
        '.css':'text/css',
        '.js':'text/javascript',
        '.png':'image/png'
    }
    const contentType=mime[extName]||'application/octet-stream';
    fs.readFile((filePath),(error,content)=>{
        if(error){
            resp.writeHead(404,{'Content-Type':"text/html"})
            resp.end('404:Page not found');
        }
        else{
            resp.writeHead(200,{'Content-Type':contentType});
            resp.end(content,'utf-8');
        }
    })
});
server.listen(port,()=>{
    console.log("Server listening to http://localhost:",port);
})