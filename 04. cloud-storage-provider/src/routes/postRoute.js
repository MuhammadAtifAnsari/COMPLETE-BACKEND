import express from 'express';
import multer from 'multer';
import postModel from "../models/postModel.js";
import uploadFile from '../services/storage.service.js';

const postRoute = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

// eg
postRoute.get('/', (req, res) => {
    res.send('create-post api');
    console.log('create-post api');
});

postRoute.post('/', upload.single("image"), async (req, res) => {

    console.log(req.body);
    console.log(req.file);
    
    const result = await uploadFile(req.file.buffer);
    console.log(result);
    
    const post = await postModel.create({
        image: result.url,     
        caption: req.body.caption,
    });

    res.status(201).json({
        message: 'create post successfully!',
        post
    });

});










export default postRoute;