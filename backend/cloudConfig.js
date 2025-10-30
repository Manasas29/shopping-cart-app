const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure Cloudinary with credentials from environment variables
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

// Create a Cloudinary Storage engine for multer
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'your_folder_name',  // change to your desired Cloudinary folder
        allowedFormats: ['png', 'jpg', 'jpeg']
    }
    });

    // Export both cloudinary instance and the storage engine
    module.exports = {
    cloudinary,
    storage
};
