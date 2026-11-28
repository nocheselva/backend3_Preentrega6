import mongoose from 'mongoose';
import { ORDER_PRIORITY, ORDER_STATUS } from '../constants/index.js';
import { OrderRepository } from '../repositories/order.repository.js';
import { UserModel } from '../models/user.model.js';

const orderRepository = new OrderRepository();

export class OrderService {
  async getAllOrders() {
    return orderRepository.findAll();
  }

  async getOrderById(oid) {
    if (!mongoose.Types.ObjectId.isValid(oid)) {
      const err = new Error('ID de pedido inválido.');
      err.statusCode = 400;
      throw err;
    }
    const order = await orderRepository.findById(oid);
    if (!order) {
      const err = new Error('Pedido no encontrado.');
      err.statusCode = 404;
      throw err;
    }
    return order;
  }

  async createOrder(payload) {
    const { userId, items, shippingAddress, priority, code } = payload || {};

    if (!userId || !Array.isArray(items) || items.length === 0 || !shippingAddress) {
      const err = new Error('Faltan datos obligatorios para crear el pedido (userId, items, shippingAddress).');
      err.statusCode = 400;
      throw err;
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      const err = new Error('userId inválido.');
      err.statusCode = 400;
      throw err;
    }

    const user = await UserModel.findById(userId).lean();
    if (!user) {
      const err = new Error('Usuario asociado al pedido no encontrado.');
      err.statusCode = 404;
      throw err;
    }

    const calculatedTotal = items.reduce((acc, item) => {
      const qty = Number(item.quantity);
      const price = Number(item.unitPrice);
      if (!item.title || !Number.isFinite(qty) || qty < 1 || !Number.isFinite(price) || price < 0) {
        const err = new Error('Cada ítem debe tener title, quantity >= 1 y unitPrice >= 0.');
        err.statusCode = 400;
        throw err;
      }
      return acc + qty * price;
    }, 0);

    const orderData = {
      code: code || `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId,
      items,
      totalAmount: Number.isFinite(Number(payload.totalAmount)) ? Number(payload.totalAmount) : calculatedTotal,
      shippingAddress,
      status: ORDER_STATUS.PENDING,
      priority: priority || ORDER_PRIORITY.MEDIUM,
    };

    return orderRepository.create(orderData);
  }

  async updateOrderStatus(oid, status) {
    if (!mongoose.Types.ObjectId.isValid(oid)) {
      const err = new Error('ID de pedido inválido.');
      err.statusCode = 400;
      throw err;
    }

    if (!status || !Object.values(ORDER_STATUS).includes(status)) {
      const err = new Error(`Estado de pedido inválido. Valores permitidos: ${Object.values(ORDER_STATUS).join(', ')}.`);
      err.statusCode = 400;
      throw err;
    }

    const updated = await orderRepository.updateStatus(oid, status);
    if (!updated) {
      const err = new Error('Pedido no encontrado.');
      err.statusCode = 404;
      throw err;
    }

    return updated;
  }
}