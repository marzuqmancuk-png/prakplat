const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// pakai path yang sesuai lokasi file router
const bookRouter = require('./routes/books'); // <-- perbaiki di sini
app.use('/books', bookRouter);
// IMPORT 10 ROUTER SESUAI CONTROLLER
const usersRouter = require('./routes/users.routes');
const buyersRouter = require('./routes/buyers.routes');
const productsRouter = require('./routes/products.routes');
const vouchersRouter = require('./routes/vouchers.routes');
const ordersRouter = require('./routes/orders.routes');
const detailOrdersRouter = require('./routes/detailOrders.routes');
const ratingsRouter = require('./routes/ratings.routes');

// PASANG ROUTER KE ENDPOINT
app.use('/users', usersRouter);
app.use('/buyers', buyersRouter);
app.use('/products', productsRouter);
app.use('/vouchers', vouchersRouter);
app.use('/orders', ordersRouter);
app.use('/detail-orders', detailOrdersRouter);
app.use('/ratings', ratingsRouter);

app.get('/', (req, res) => {
  res.send('Server berjalan!');
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});
