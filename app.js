const express= require('express');
const app= express();
const bodyParser= require('body-parser');
const morgan = require('morgan');
const mongoose= require('mongoose');
const productRouter= require('./routers/product');
const categoryRouter= require('./routers/category');
const userRouter= require('./routers/user');
const orderRouter= require('./routers/order');
const bcrypt= require('bcryptjs');
const authJwt= require('./helpers/jwt');
const errorHandler= require('./helpers/error-handler');
//const { use } = require('react');
require('dotenv/config');
const api= process.env.API_URL;
app.use(morgan('tiny'));
//middleware
app.use(bodyParser.json());
app.use(authJwt());
app.use(`${api}/products`, productRouter);
app.use(`${api}/categories`, categoryRouter);
app.use(`${api}/users`, userRouter);
app.use(`${api}/orders`, orderRouter);

//app.use(`${api}/orders`, orderRouter);
app.use(errorHandler);

//Database
    mongoose.connect(process.env.CONNECTION_STRING)
    .then(()=>{
        console.log('Database Connection is ready...')})
    .catch((err)=>{
        console.log(err);
    });
app.listen(3000,()=>{
        console.log("server started at port 3000");
});