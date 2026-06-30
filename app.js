import http from 'http';

const server=http.createServer((req,res)=>{
  console.log(req)
});

const port=4001;
server.listen(port,()=>{
  console.log(`server is running on http://localhost:${port}`)
})