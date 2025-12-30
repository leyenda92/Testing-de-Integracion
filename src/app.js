const express = require('express');
const app = express();

const userRoutes = require('./routes/users.routes');
const productRoutes = require('./routes/products.routes');
const orderRoutes = require('./routes/orders.routes');
const paymentRoutes = require('./routes/payments.routes');
const errorHandler = require('./middlewares/error.middleware');

app.use(express.json());

app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);
app.use('/payments', paymentRoutes);

app.use(errorHandler);

module.exports = app;
