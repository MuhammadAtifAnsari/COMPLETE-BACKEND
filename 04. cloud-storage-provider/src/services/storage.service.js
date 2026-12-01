import ImageKit from "@imagekit/nodejs";
import 'dotenv/config';

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadFile(buffer) {

    console.log(buffer);
    
    const response = await client.files.upload({
        file: buffer.toString('base64') ,
        fileName: 'image.jpg',
    });

    return response;

}

export default uploadFile;