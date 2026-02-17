import { test } from '@japa/runner'
import Database from '@ioc:Adonis/Lucid/Database'
import User from 'App/Models/User'

test.group('UserController E2E', (group) => {
  group.each.setup(async () => {
    await Database.beginGlobalTransaction()
    return async () => {
      await Database.rollbackGlobalTransaction()
    }
  })

  test('GET /users deve retornar usuários', async ({ assert, client }) => {
    await User.create({ name: 'Rigo Caio', email: 'rigo@gmail.com' })

    const response = await client.get('/users')

    response.assertStatus(200)
    const body = response.body()
    assert.isArray(body)
    assert.lengthOf(body, 1)
    assert.equal(body[0].email, 'rigo@gmail.com')
  })
})
