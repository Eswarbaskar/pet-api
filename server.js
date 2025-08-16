// server.js
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRouter = require('./routes/authRouter');
const petRoutes = require("./routes/petRouter");
const reportRoutes = require("./routes/reportRouter");
const cors = require("cors")

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors())
const PORT = process.env.PORT || 5000;


app.use('/api', authRouter );


app.use("/api/pets", petRoutes);
app.use("/api/reports", reportRoutes);

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB connected');
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => console.error('MongoDB connection error:', err));
