require('dotenv').config()
const express = require('express')
const app = express();
const path = require('path')

app.use('/dist', express.static(path.join(__dirname,'dist')))
app.use('/src', express.static(path.join(__dirname, 'src')))

app.get('/', (req, res) =>{
  res.sendFile(path.join(__dirname, 'src','index.html'))
})

app.get('/config.js', (req, res) => {
  res.type('application/javascript')
  res.send(`window.GOOGLE_MAPS_API_KEY =  "${process.env.GOOGlE_MAPS_API_KEY}";`);
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running'))