//using express framework
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');


app.use(express.json());
app.use(cors());
//connect to mongodb
mongoose.connect('mongodb://localhost:27017/product', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(()=> console.log('MongoDB connected'))
.catch(err => console.log(err));

//sample in memory storage for todd list
// let todos=[];

//define a schema
const productSchema = new mongoose.Schema({
  title: { type:String, required: true },
  description: { type:String, required: true },
  category: { type:String, require: true },  
  price: { type:Number, require: true },        
  image: { type:String, require: true },
  stock: { type: Number, require: true },
  rating: { type: Number, require: true },
  size: { type: Array, default: ['M','S','L','XL','XXL'] },
});

//create a model
const Productmodel = mongoose.model('Product', productSchema);


//create a new item
app.post('/products',async(req,res)=>{
    const {title,description,category,price,image,stock,rating} = req.body;

    try{
    const newProduct = new Productmodel({title, description, category, price, image, stock, rating});
    await newProduct.save()
    .then(()=> console.log('Product saved'))
    res.status(201).json(newProduct);

    }catch(err){
        console.log(err);
        res.status(500).json({error: err.message});
    }


});


//get all Items
app.get('/products',async(req,res)=>{
    try {
        const products = await Productmodel.find();
        res.json(products);

    } catch (error) {
        console.log(error);
        
    }
})
//update an item
app.put('/products/:id',async(req,res)=>{
    try {
        const {title,description,category,price,image,stock,rating} = req.body;
        const id = req.params.id;
        const updatedProduct = await Productmodel.findByIdAndUpdate(
        id,
        {title,description,category,price,image,stock,rating},
        {new: true}
    )
    if (!updatedProduct) {
        return res.status(404).json({message: "product not found"})
    }
    res.json(updatedProduct)
    } catch (error) {
        console.log(error);
    }
    
})

// get a single item by id
app.get('/products/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const product = await Productmodel.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});



//delete an item
app.delete('/products/:id',async(req,res)=>{
    try {
        const id = req.params.id;
        await Productmodel.findByIdAndDelete(id);
        res.status(204).end();
    } catch (error) {
        console.log(error);
        res.status(500).json({message: error.message});
    }
    
})


// app.post('/users',(req,res)=>{
//     UsersModel.create(req.body)
//     .then(Users=> res.json(Users))
//     .catch(err=>res.json(err))
// })


const port = 4000;
app.listen(port,()=>{
    console.log('Server is running on port '+port);
});