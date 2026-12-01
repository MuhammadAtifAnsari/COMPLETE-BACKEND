import express from 'express';
import postModel from '../models/postModel.js';

const feedRoute = express.Router();

feedRoute.get('/', (req, res) => {
    res.send('feed api');
    console.log('feed api');
});



export default feedRoute;