const express = require('express');
const router = express.Router();
const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });


const {uploadFiles, allFiles, deleteFile} = require('../controller/fileController');
router.post('/upload',upload.single("file"), uploadFiles)
router.get('/allfiles', allFiles);
router.delete("/:fileName",deleteFile)
module.exports = router;