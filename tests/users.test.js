const request = require('supertest');
const app = require('../app'); 
const { sequelize, Users } = require('../models');

beforeAll(async () => {
  await sequelize.sync({ force: true }); 
});

afterAll(async () => {
  await sequelize.close();
});

describe('Tests API Utilisateurs', () => {

  let userId;

  test('POST /users - Créer un utilisateur', async () => {
    const res = await request(app)
      .post('/users')
      .send({ firstname: 'Test', lastname: 'User' });
    expect(res.statusCode).toBe(201);
    expect(res.body.firstname).toBe('Test');
    userId = res.body.id;
    expect(userId).toBeDefined();
  });

  test('GET /users - Récupérer tous les utilisateurs', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('PUT /users/:id - Modifier un utilisateur', async () => {
    const res = await request(app)
      .put(`/users/${userId}`)
      .send({ firstname: 'Updated', lastname: 'User' });

    expect(res.statusCode).toBe(200);
    expect(res.body.firstname).toBe('Updated');
  });

  test('DELETE /users/:id - Supprimer un utilisateur', async () => {
    const res = await request(app).delete(`/users/${userId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Utilisateur supprimé');
  });

});
