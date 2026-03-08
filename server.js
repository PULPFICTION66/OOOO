const http=require("http")
const fs=require("fs")
const path=require("path")
const port=8080
const root=__dirname
const types={".html":"text/html",".css":"text/css",".js":"text/javascript",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".svg":"image/svg+xml",".ico":"image/x-icon",".json":"application/json",".txt":"text/plain"}
const server=http.createServer((req,res)=>{
  const url=decodeURIComponent(req.url.split("?")[0])
  const filePath=path.join(root,url==="\/"?"index.html":url)
  fs.stat(filePath,(err,stat)=>{
    if(err||!stat.isFile()){res.writeHead(404,{"Content-Type":"text/plain"});res.end("Not Found");return}
    const ext=path.extname(filePath).toLowerCase()
    res.writeHead(200,{"Content-Type":types[ext]||"application/octet-stream","Cache-Control":"no-cache"})
    fs.createReadStream(filePath).pipe(res)
  })
})
server.listen(port,()=>{console.log(`Server running at http://localhost:${port}/`)})

