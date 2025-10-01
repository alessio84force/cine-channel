const express = require('express');
const http = require('http');
const bodyParser = require('body-parser');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { path: '/ws' });

app.use(bodyParser.json());

app.get('/api/top-creators', (req,res) => {
  const sample = [
    { id:1, name:'CinemaMaster', subs:58200, avatar:'/images/creator1.jpg' },
    { id:2, name:'FilmLoverPro', subs:43120, avatar:'/images/creator2.jpg' }
  ];
  res.json({ topCreators: sample });
});

app.post('/api/contacto', (req,res) => {
  console.log('Contacto', req.body);
  // TODO: send email via SendGrid / Nodemailer
  res.json({ ok:true });
});

io.of('/top-creators').on('connection', socket => {
  console.log('Client connected to /top-creators');
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, ()=> console.log('Backend running on', PORT));
