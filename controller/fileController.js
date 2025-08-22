const supabase = require('../utils/supabase');
require('dotenv').config();
// const multer = require('multer');



const uploadFiles =  async (req, res) => {
    try{
        console.log("👉 req.body:", req.body);
    console.log("👉 req.file:", req.file);
    const file = req.file;
       const { filename, category } = req.body;

    if (!file || !filename || !category) {
      return res.status(400).json({ error: "File, filename, and category are required" });
    }

    const { data, error } = await supabase.storage
        .from("my-bucket")
        .upload(`uploads/${Date.now()}-${file.originalname}`, file.buffer, {
            contentType: file.mimetype,
        });

    if (error) return res.status(400).json({ error: error.message });

    res.json({  message: "File uploaded successfully", path: data.path,  filename,
      category, });
} catch (err) {
    console.error("Upload error:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// const allFiles =  async (req, res) => {
//     try {
//     const { data, error } = await supabase.storage.from("my-bucket").list("uploads");
//     if (error) return res.status(400).json({ error: error.message });

//      const filesWithUrl = data.map(file => {
//       const { data: publicData } = supabase
//         .storage
//         .from("my-bucket")
//         .getPublicUrl(`uploads/${file.name}`);

//         return {
//         _id: file.id || file.name,
//         filename: file.name,
//         category: file.metadata?.mimetype || file.name.split('.').pop(),
//         size: file.metadata?.size,
//         url: publicData.publicUrl ,
       
//       };
//     });
//   res.json(filesWithUrl);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// }

// };
//     res.json(data);
// };

const allFiles = async (req, res) => {
  try {
    // Supabase se uploads folder ke files laa rahe
    const { data, error } = await supabase
      .storage
      .from("my-bucket")
      .list("uploads");

    if (error) return res.status(400).json({ error: error.message });

    // Har file ka public URL generate karna
    const filesWithUrl = data.map((file) => {
      const { data: publicUrlData } = supabase
        .storage
        .from("my-bucket")
        .getPublicUrl(`uploads/${file.name}`);

      return {
        _id: file.id || file.name,
        filename: file.name,
        category: file.metadata?.mimetype || "unknown",
        size: file.metadata?.size || 0,
        url: publicUrlData.publicUrl, // 👈 sabse important
      };
    });

    res.json(filesWithUrl);
  } catch (err) {
    console.error("Error fetching files:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
};


const deleteFile = async (req, res) => {
    const { fileName } = req.params;
    const { data, error } = await supabase.storage.from("my-bucket").remove([`uploads/${fileName}`]);
    if (error) return res.status(400).json({ error: error.message });
    res.json({ deleted: data });
};

module.exports = {
    uploadFiles,
    allFiles,
    deleteFile
    
}