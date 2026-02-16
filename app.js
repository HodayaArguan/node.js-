// const express = require('express')
// const app = express()
// app.use(express.json())

// const recipeRoutes=require('./routes/recipeRoutes')
// // const authMiddlware=require('middleware', authMiddlware)
// const { errorHandler } = require('./middleware/authMiddleware')
// app.use('/recipes', recipeRoutes);
// // app.use('/middleware', authMiddlware)
// app.use(errorHandler);
// app.listen(8000,()=>{
//     console.log("port 8000");
    
// })

const express = require('express')
const mongoose = require('mongoose')
const app = express();
app.use(express.json());


const dbURI = 'mongodb+srv://hodaya1286_db_user:BftMw47lKr1iDzH1@clusterhodaya.ufsllqb.mongodb.net/?appName=ClusterHodaya';

mongoose.connect(dbURI)
  .then(() => console.log("Connected to MongoDB!"))
  .catch((err) => console.log("Connection error:", err));

const recipeRoutes = require('./routes/recipeRoutes');
const { errorHandler } = require('./middleware/authMiddleware');

app.use('/recipes', recipeRoutes);
app.use(errorHandler);

app.listen(8000, () => {
    console.log("port 8000");
})
