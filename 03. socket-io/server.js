import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const port = 3000;

const app = express();
const server = createServer(app);
const io = new Server(server);


app.get('/', (req, res) => {
  res.send('web socket io practice!');
});

io.on('connection', (socket) => {
    console.log('a user connected');
});

server.listen(port, () => {
  console.log(`server running at ${port}`);
});