import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.config.js';
import { UserModel } from '../src/models/user.model.js';
import { OrderModel } from '../src/models/order.model.js';
import { ProductModel } from '../src/models/product.model.js';

before(async function () {
  this.timeout(20000);
  await connectDB();
});

afterEach(async function () {
  this.timeout(15000);
  await Promise.all([
    UserModel.deleteMany({}),
    OrderModel.deleteMany({}),
    ProductModel.deleteMany({}),
  ]);
});

after(async function () {
  this.timeout(15000);
  await mongoose.connection.close();
});