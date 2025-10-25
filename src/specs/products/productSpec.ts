import ProductModel from '../../models/product.model';
import Product from '../../types/products.type';

const productModel = new ProductModel();

describe('Product Model', () => {
  describe('Test methods exist', () => {
    it('should have a getProducts method', () => {
      expect(productModel.getProducts).toBeDefined();
    });

    it('should have a getProduct method', () => {
      expect(productModel.getProduct).toBeDefined();
    });

    it('should have a create method', () => {
      expect(productModel.create).toBeDefined();
    });

    it('should have an update method', () => {
      expect(productModel.update).toBeDefined();
    });

    it('should have a deleteProduct method', () => {
      expect(productModel.deleteProduct).toBeDefined();
    });
  });

  describe('Test Product Model Logic', () => {
    const product = {
      name: 'Test Laptop',
      price: 1200.99,
      category: 'Electronics',
    } as Product;

    let createdProductId: string;

    it('create method should add a product', async () => {
      const result = await productModel.create(product);
      createdProductId = result.id as string;

      expect(result.name).toBe(product.name);
      expect(result.price).toBe(product.price);
      expect(result.category).toBe(product.category);
      expect(result.id).toBeDefined();
    });

    it('getProducts method should return a list of products', async () => {
      const result = await productModel.getProducts();
      expect(result.length).toBeGreaterThan(0);
    });

    it('getProduct method should return the correct product', async () => {
      const result = await productModel.getProduct(createdProductId);
      expect(result.id).toBe(createdProductId);
      expect(result.name).toBe(product.name);
      expect(result.price).toBe(product.price);
      expect(result.category).toBe(product.category);
    });

    it('update method should modify product data', async () => {
      const updatedProduct = {
        id: createdProductId,
        name: 'Updated Laptop',
        price: 999.99,
        category: 'Electronics Updated',
      } as Product;

      const result = await productModel.update(updatedProduct);
      expect(result.name).toBe(updatedProduct.name);
      expect(result.price).toBe(updatedProduct.price);
      expect(result.category).toBe(updatedProduct.category);
    });

    it('deleteProduct method should remove the product', async () => {
      const result = await productModel.deleteProduct(createdProductId);
      expect(result.id).toBe(createdProductId);
    });
  });
});
