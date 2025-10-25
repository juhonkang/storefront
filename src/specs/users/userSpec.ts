import UserModel from '../../models/user.model';
import User from '../../types/user.type';
import db from '../../database';

const userModel = new UserModel();

describe('User Model', () => {
  describe('Test methods exist', () => {
    it('should have a getUsers method', () => {
      expect(userModel.getUsers).toBeDefined();
    });

    it('should have a findUser method', () => {
      expect(userModel.findUser).toBeDefined();
    });

    it('should have a create method', () => {
      expect(userModel.create).toBeDefined();
    });

    it('should have an update method', () => {
      expect(userModel.update).toBeDefined();
    });

    it('should have a deleteUser method', () => {
      expect(userModel.deleteUser).toBeDefined();
    });

    it('should have an authenticate method', () => {
      expect(userModel.authenticate).toBeDefined();
    });
  });

  describe('Test User Model Logic', () => {
    const user = {
      email: 'test_model@example.com',
      user_name: 'test_model',
      first_name: 'Test',
      last_name: 'Model',
      password: 'password123',
    } as User;

    let createdUserId: string;

    it('create method should add a user', async () => {
      const result = await userModel.create(user);
      createdUserId = result.id as string;

      expect(result.email).toBe(user.email);
      expect(result.user_name).toBe(user.user_name);
      expect(result.first_name).toBe(user.first_name);
      expect(result.last_name).toBe(user.last_name);
      expect(result.id).toBeDefined();
    });

    it('getUsers method should return a list of users', async () => {
      const result = await userModel.getUsers();
      expect(result.length).toBeGreaterThan(0);
    });

    it('findUser method should return the correct user', async () => {
      const result = await userModel.findUser(createdUserId);
      expect(result.id).toBe(createdUserId);
      expect(result.email).toBe(user.email);
      expect(result.user_name).toBe(user.user_name);
    });

    it('authenticate method should return user with valid credentials', async () => {
      const result = await userModel.authenticate(user.email, user.password);
      expect(result).not.toBeNull();
      if (result) {
        expect(result.email).toBe(user.email);
      }
    });

    it('authenticate method should return null with invalid password', async () => {
      const result = await userModel.authenticate(user.email, 'wrongpassword');
      expect(result).toBeNull();
    });

    it('update method should modify user data', async () => {
      const updatedUser = {
        id: createdUserId,
        email: 'test_model_updated@example.com',
        user_name: 'test_model_updated',
        first_name: 'TestUpdated',
        last_name: 'ModelUpdated',
        password: 'newpassword123',
      } as User;

      const result = await userModel.update(updatedUser);
      expect(result.email).toBe(updatedUser.email);
      expect(result.user_name).toBe(updatedUser.user_name);
      expect(result.first_name).toBe(updatedUser.first_name);
      expect(result.last_name).toBe(updatedUser.last_name);
    });

    it('deleteUser method should remove the user', async () => {
      const result = await userModel.deleteUser(createdUserId);
      expect(result.id).toBe(createdUserId);
    });
  });
});
