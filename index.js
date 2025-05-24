const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config()
const express = require('express');
const cors = require('cors')
const app = express()
const port = process.env.PORT || 3000 ;

app.use(cors());
app.use(express.json())



// home section 
const gardeners = [
  { name: "John Doe", status: "active", location: "California", experience: 5 },
  { name: "Jane Smith", status: "active", location: "Texas", experience: 3 },
  { name: "Emily Johnson", status: "active", location: "Florida", experience: 4 },
  { name: "Michael Brown", status: "active", location: "New York", experience: 6 },
  { name: "Sara Lee", status: "active", location: "Nevada", experience: 2 },
  { name: "David White", status: "active", location: "Arizona", experience: 8 },
  { name: "Tom Wilson", status: "inactive", location: "Michigan", experience: 3 },
  { name: "Linda Clark", status: "inactive", location: "Illinois", experience: 1 },
  { name: "Robert Davis", status: "inactive", location: "Ohio", experience: 4 },
  { name: "Sophia Martinez", status: "inactive", location: "Georgia", experience: 2 }
];

// tips section
const tips= [
  {"title": "Water Early in the Morning","description": "Reduce evaporation and fungal diseases by watering plants early."},
  {"title": "Use Compost Regularly","description": "Feed your soil naturally with compost to boost growth."},
  {"title": "Rotate Crops Annually","description": "Prevent soil depletion and pests by changing plant positions."},
  {"title": "Mulch to Retain Moisture","description": "Keep roots cool and moist by adding a layer of mulch."},
  {"title": "Choose Native Plants","description": "Grow species adapted to your region for better results."},
  {"title": "Prune Dead Branches","description": "Encourage healthy growth and prevent disease spread."}
]





const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.lrktdyk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions  to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

    const gardenCollection = client.db('gardenDB').collection('garden')

    


    //tips section
    const tipsCollection = client.db('gardenDB').collection('tips');

    //home section
    const collection = client.db('gardenDB').collection('gardeners');

    //tips sections
    const counts = await tipsCollection.estimatedDocumentCount();
      if (counts === 0) {
        await  tipsCollection.insertMany(tips);
        console.log(" Gardeners data inserted into MongoDB.");
      }

    //home section
      const count = await collection.estimatedDocumentCount();
      if (count === 0) {
        await  collection.insertMany(gardeners);
        console.log(" Gardeners data inserted into MongoDB.");
      }

      //tips sections
      app.get('/tips', async (req, res) => {
  
      const actives = await tipsCollection.find({}).limit(6).toArray();
      res.send(actives);
    });

    // home section 
    app.get('/gardeners', async (req, res) => {
  
      const active = await collection.find({ status: "active" }).limit(6).toArray();
      res.send(active);
    });



    //browser section
    app.get('/garden/public', async (req, res) => {
  const publicGardens = await gardenCollection.find({ availability: "Public" }).toArray();
  res.send(publicGardens);
});










    app.get('/garden',async(req,res)=>{
            const result = await gardenCollection.find().toArray();
            res.send(result)

    })

    app.get("/garden/:id", async(req,res) => {
      const id = req.params.id ;
      const quire = {_id: new ObjectId(id)}
      const result = await gardenCollection.findOne(quire);
      res.send(result)

    })

    app.post('/garden',async(req, res)=>{
        const newGarden =req.body ;
        console.log(newGarden)
        const result = await gardenCollection.insertOne(newGarden)
        res.send(result)
    })

    app.put('/garden/:id',async(req,res)=>{
      const id = req.params.id ;
      const filter = {_id: new ObjectId(id)};
      const options ={ upsert: true};
      const updateGarden= req.body
      const updateDoc = {
        $set:updateGarden
      }
      const result = await gardenCollection.updateOne(filter,updateDoc,options);
      res.send(result) ;

    })

    app.delete('/garden/:id',async(req,res)=>{
       const id = req.params.id
       const quire = {_id: new ObjectId(id)}
       const result = await gardenCollection.deleteOne(quire)
       res.send(result)
    })


    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);








app.get('/', (req, res) => {
  res.send('gardening server is must more beautiful')
})

app.listen(port, () => {
  console.log(`gardening server is must more beautiful db ${port}`)
})

