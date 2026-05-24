const express = require('express')
const cors = require('cors')

const app = express()

const port = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

// PLC Data
let d110 = 0, d111 = 0, d112 = 0, d113 = 0, d114 = 0;
let d115 = 0, d116 = 0, d117 = 0, d118 = 0, d119 = 0;

// TEST
app.get('/', (req, res) => {
  res.send('Server OK')
})

// ESP32 gửi dữ liệu
app.post('/', (req, res) => {

  console.log(req.body)

  d110 = req.body.d110
  d111 = req.body.d111
  d112 = req.body.d112
  d113 = req.body.d113
  d114 = req.body.d114
  d115 = req.body.d115
  d116 = req.body.d116
  d117 = req.body.d117
  d118 = req.body.d118
  d119 = req.body.d119

  res.json({
    success: true
  })
})

// WEB lấy dữ liệu
app.get('/data', (req, res) => {

  res.json({
    d110,
    d111,
    d112,
    d113,
    d114,
    d115,
    d116,
    d117,
    d118,
    d119
  })
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})