import ImageKit from '@imagekit/nodejs';
import config from "../config/config.js"

const client = new ImageKit({
    privateKey: config.IMAGEKIT_PRIVATE_KEY,
    publicKey: config.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: config.IMAGEKIT_URI_ENDPOINT,
});

async function uploadFile(file, fileName) {
    const result = await client.files.upload({
        file: file,
        fileName: fileName
    })

    return result
}


export default {
    uploadFile
}