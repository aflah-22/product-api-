const express = require("express");
const app = express();

app.use(express.json());

let products = [
  {
    id: 1,
    title: "Laptop",
    price: 50000,
    imageUrl: "https://example.com/laptop.jpg"
  },
  {
    id: 2,
    title: "Phone",
    price: 20000,
    imageUrl: "https://example.com/phone.jpg"
  }
];


// GET All Products
app.get("/api/products", (req, res) => {
  res.json(products);
});


// GET Single Product
app.get("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});


// CREATE Product
app.post("/api/products", (req, res) => {
  const { title, price, imageUrl } = req.body;

  const newProduct = {
    id: products.length + 1,
    title,
    price,
    imageUrl
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});


// UPDATE Product
app.put("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { title, price, imageUrl } = req.body;

  product.title = title;
  product.price = price;
  product.imageUrl = imageUrl;

  res.json(product);
});


// DELETE Product
app.delete("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);

  products = products.filter(p => p.id !== id);

  res.json({ message: "Product deleted" });
});



app.listen(3000, () => {
  console.log("Server running on port 3000");
});