const express=require('express')
const cors=require("cors")
const app=express()
const port=5000
const GunRouter=require("./routes/gunRoutes")

app.use(cors())
app.use(express.json())

app.use('/api',GunRouter)



  app.listen(port, () => {
    console.log('Server running on http://localhost:5000');
  });

