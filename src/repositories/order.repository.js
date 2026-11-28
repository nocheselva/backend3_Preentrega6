import { OrderModel } from '../models/order.model.js';

export class OrderRepository {
  async findAll() {
    return OrderModel.find().lean();
  }

  async findById(id) {
    return OrderModel.findById(id).lean();
  }

  async create(data) {
    const doc = await OrderModel.create(data);
    return doc.toObject();
  }

  async updateStatus(id, status) {
    return OrderModel.findByIdAndUpdate(
      id,
      { status },
      { returnDocument: 'after', runValidators: true }
    ).lean();
  }
}