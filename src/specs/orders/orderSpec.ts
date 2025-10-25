import OrderModel from '../../models/orders.model';
import ProductModel from '../../models/product.model';
import UserModel from '../../models/user.model';
import Order from '../../types/orders.type';
import Product from '../../types/products.type';
import User from '../../types/user.type';

const orderModel = new OrderModel();
const productModel = new ProductModel();
const userModel = new UserModel();

describe('Order Model', () => {
  describe('Test methods exist', () => {
    it('should have a getOrders method', () => {
      expect(orderModel.getOrders).toBeDefined();
    });

    it('should have a getOrder method', () => {
      expect(orderModel.getOrder).toBeDefined();
    });

    it('should have a create method', () => {
      expect(orderModel.create).toBeDefined();
    });

    it('should have an update method', () => {
      expect(orderModel.update).toBeDefined();
    });

    it('should have a deleteOrder method', () => {
      expect(orderModel.deleteOrder).toBeDefined();
    });
  });

  describe('Test Order Model Logic', () => {
    let testProductId: string;
    let testUserId: string;
    let createdOrderId: string;

    beforeAll(async () => {
      // Create a test user
      const user = {
        email: 'order_test@example.com',
        user_name: 'order_test',
        first_name: 'Order',
        last_name: 'Test',
        password: 'password123',
      } as User;
      const createdUser = await userModel.create(user);
      testUserId = createdUser.id as string;

      // Create a test product
      const product = {
        name: 'Test Product for Order',
        price: 50.0,
        category: 'Test Category',
      } as Product;
      const createdProduct = await productModel.create(product);
      testProductId = createdProduct.id as string;
    });

    const order = {
      quantity: 3,
      status: 'active',
    } as Order;

    it('create method should add an order', async () => {
      order.product_id = testProductId;
      order.user_id = testUserId;

      const result = await orderModel.create(order);
      createdOrderId = result.id as string;

      expect(result.product_id).toBe(testProductId);
      expect(result.user_id).toBe(testUserId);
      expect(result.quantity).toBe(order.quantity);
      expect(result.status).toBe(order.status);
      expect(result.id).toBeDefined();
    });

    it('getOrders method should return a list of orders', async () => {
      const result = await orderModel.getOrders();
      expect(result.length).toBeGreaterThan(0);
    });

    it('getOrder method should return the correct order', async () => {
      const result = await orderModel.getOrder(createdOrderId);
      expect(result.id).toBe(createdOrderId);
      expect(result.quantity).toBe(order.quantity);
      expect(result.status).toBe(order.status);
    });

    it('update method should modify order data', async () => {
      const updatedOrder = {
        id: createdOrderId,
        quantity: 5,
        status: 'complete',
      } as Order;

      const result = await orderModel.update(updatedOrder);
      expect(result.quantity).toBe(updatedOrder.quantity);
      expect(result.status).toBe(updatedOrder.status);
    });

    it('deleteOrder method should remove the order', async () => {
      const result = await orderModel.deleteOrder(createdOrderId);
      expect(result.id).toBe(createdOrderId);
    });

    afterAll(async () => {
      // Clean up test data
      await productModel.deleteProduct(testProductId);
      await userModel.deleteUser(testUserId);
    });
  });
});
