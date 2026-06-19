import http from "http";
import url from "url";
import fs from "fs";

const server = http.createServer((req, res) => {
  const urlParse = url.parse(req.url, true);

  if (urlParse.pathname == "/user") {
    res.end("Hello from Server");
    
  } else if (urlParse.pathname == "/product") {
    res.end(`Product Data: ${urlParse.query.name}`);
    
  } else if (urlParse.pathname == "/create") {
    fs.writeFile(urlParse.query.filename, "hello-boss", (err) => {
      if (err) {
        return res.end("File not created");
      } else {
        res.end("File created successfully");
      }
    });

  }  else if(urlParse.pathname=='/shibbu'){
    fs.readFile("index.html","utf8",(err,data)=>{
      
        res.end(data)
    })

  }else if(urlParse.pathname=='/delete'){
    fs.readFile("index.html","utf8",(err,data)=>{
        if(err){
            res.end("file not  exist")
        }
        fs.unlink("index.txt",(err)=>{
            res.end("file deleted succsefully")
        })
    })
}
});

server.listen(5000, () => {
  console.log("Server is running on port 5000");
});