const supabase = require('../utils/supabase');
require('dotenv').config();





const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    console.log("Incoming body:", req.body);

    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // ✅ Sign up directly with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { username } // stored in user_metadata
      }
    });

    if (error) {
      console.error("Supabase signup error:", error);
      return res.status(400).json({ error: error.message });
    }

    return res.status(201).json({
      message: "✅ User registered successfully. Please check your email to verify your account.",
      user: data.user,
      session: data.session
    });
  } catch (err) {
    console.error("Register API crashed:", err);
    return res.status(500).json({ error: err.message || "Internal Server Error" });
  }
};
     


const loginUser = async (req , res)=>{
  console.log("Request body:", req.body);

    try{
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });
        if (error) {
            return res.status(400).json({ error: error.message });
        }
        return res.status(200).json({
            message: '✅ User logged in successfully',
            user: data.user,
            session: data.session
        });
    }catch(err){
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}





const addUser =  async (req, res) => {
    console.log('req.body:', req.body); // Add this line
    try {
        const { name, number, age } = req.body;
        console.log('Parsed data:', { name, number, age }); // Add this line
        if (!name || !number || !age) {
            return res.status(400).json({ error: "Name and age are required" });
        }
        const { data, error } = await supabase
            .from("users")
            .insert([{ name,number, age }])
            .select();
        if (error) return res.status(400).json({ error: error.message });
        res.json(data);
    } catch (error) {
        console.error("Error adding user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

const getUsers =  async (req, res) => {
    const { data, error } = await supabase.from("users").select("*");
    if (error) return res.status(400).json({ error: error.message });
    res.json(data);
};


// Get current user by userId
const currentUser =  async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase.auth.admin.getUserById(id);

    if (error) return res.status(400).json({ error: error.message });

    return res.json({
      id: data.user.id,
      email: data.user.email,
      username: data.user.user_metadata?.username || "No username",
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};



module.exports = {
    registerUser,
    loginUser,
    addUser,
    getUsers,
    currentUser
}