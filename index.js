const express = require('express');
const app = express();
const cors = require('cors');
const supabase = require('./utils/supabase');
// const userRoutes = require('./routes/user.routes')
const userRoutes = require('./routes/user.routes')
const fileRoutes = require('./routes/file.routes')

require('dotenv').config();


app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET','POST','PUT','DELETE'],
  credentials: true
}));

app.use(express.json()); // <--- parses JSON
app.use(express.urlencoded({ extended: true })); // <--- parses form bodies

app.use('/users', userRoutes);
app.use('/files', fileRoutes);


app.post("/test", (req, res) => {
  console.log("Test route body:", req.body);
  res.json({ received: req.body });
});


app.get('/', (req, res) => {
    res.send('Hello, World!');
})

app.get('/health', async (req, res) => {
  const { error } = await supabase.from('users').select('*').limit(1);
  if (error) {
    return res.status(500).json({ status: 'down', error: error.message });
  }
  res.json({ status: 'up', message: 'Supabase connected' });
  console.log('Supabase connected successfully');
});

app.listen(3000, ()=>{
    console.log('Server is running on port 3000');
})

