// creating multipart form data for file upload
import multer from 'multer';
import path from 'path';

// set storage engine
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: function(req, file, cb){
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

// init upload
const upload = multer({
    storage: storage,
    limits:{fileSize: 1000000}, // 1MB
    fileFilter: function(req, file, cb){
        checkFileType(file, cb);
    }
}).single('myImage');