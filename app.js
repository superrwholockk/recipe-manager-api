const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan')
const connectDB = require('./db')

const indexRouter = require('./routes/index');
const recipeRoutes = require('./routes/recipeRoutes');
const categoryRoutes =require('./routes/categoryRoutes');

const app = express();
connectDB();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/recipes', recipeRoutes);
app.use('/categories', categoryRoutes);


module.exports = app;
