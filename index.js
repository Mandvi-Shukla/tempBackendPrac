require('dotenv').config()

const express = require('express')
const app = express()
const port = process.env.PORT|| 4000

app.get('/', (req, res) => {
  res.send('Hello World! response for / req')
})

app.get( '/HTMLwalaPage' , (req,res)=>{
    res.send( '<h1> Shree Harivansh Pyari sakhi ju </h1>')
})

app.listen(port, () => {
  console.log(`Your app is listening on port ${port} send your req via url and get response`)
})
