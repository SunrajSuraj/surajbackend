const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let products = [
  {
    _id: 'prod1',
    title: 'Sample Website Source Code',
    description: 'Full website source code with preview link',
    category: 'source',
    price: 199,
    thumbnail: '/profile.jpg',
    fileUrl: '/files/source-sample.zip',
    previewLink: 'https://example.com/preview',
    uploadedAt: new Date()
  },
  {
    _id: 'prod2',
    title: 'Short Story PDF',
    description: 'A sample short story in PDF format',
    category: 'story',
    price: 49,
    thumbnail: '/profile.jpg',
    fileUrl: '/files/story-sample.pdf',
    uploadedAt: new Date()
  },
  {
    _id: 'prod3',
    title: 'Design Mockup (Free)',
    description: 'Sample design image (free download)',
    category: 'design',
    price: 0,
    thumbnail: '/profile.jpg',
    fileUrl: '/files/design-sample.png',
    uploadedAt: new Date(),
    isFree: true
  }
];

let paymentRequests = [];

app.get('/api/products', (req,res) => {
  res.json(products);
});

app.get('/api/products/:id', (req,res) => {
  const p = products.find(x=>x._id === req.params.id);
  if(!p) return res.status(404).json({error:'not found'});
  res.json(p);
});

app.post('/api/products', (req,res) => {
  const body = req.body;
  const id = 'prod' + (products.length+1);
  const p = Object.assign({_id:id, uploadedAt: new Date()}, body);
  products.unshift(p);
  res.json(p);
});

app.post('/api/payments/request', (req,res) => {
  const { userId, productId, transactionId, screenshotUrl } = req.body;
  const id = 'pay' + (paymentRequests.length+1);
  const doc = { _id:id, userId, productId, transactionId, screenshotUrl, status:'pending', createdAt: new Date() };
  paymentRequests.unshift(doc);
  res.json({ success:true, id });
});

app.post('/api/payments/approve/:id', (req,res) => {
  const id = req.params.id;
  const r = paymentRequests.find(x=>x._id===id);
  if(!r) return res.status(404).json({error:'not found'});
  r.status = 'approved';
  res.json(r);
});

const path = require('path');
app.use('/files', express.static(path.join(__dirname, '..', 'frontend', 'public')));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>console.log('Backend listening on', PORT));