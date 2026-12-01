import express from 'express';
import postRoute from './routes/postRoute.js';
import feedRoute from './routes/feedRoute.js';

const app = express();

app.use(express.json());


app.use('/create-post', postRoute);
app.use('/feed', feedRoute);

export { app };