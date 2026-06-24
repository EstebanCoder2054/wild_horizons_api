import http from 'node:http' // since it is a core node module, not a external JS module

const PORT = 8000

const server = http.createServer((req, res) => {
  // res.write() also writes data in the body of the response but doesn't end the stream
  res.write('This is some data \n')
  res.write('This is some more data \n')
  // res.end()
  res.end('Hello from the server!', 'utf-8', () => console.log('response end')) // this callback gets triggered at the end
})

server.listen(PORT, () => console.log(`server running on port: ${PORT}`))