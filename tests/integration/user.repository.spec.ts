import Database from "@ioc:Adonis/Lucid/Database"
import { test } from "@japa/runner"
import User from "App/Models/User"
import { UserRepository } from "App/src/infrastructure/user.repository"

test.group('UserRepository', (group) => {
  group.each.setup(async () => {
    await Database.beginGlobalTransaction()

    return async () => {
      await Database.rollbackGlobalTransaction()
    }
  })

  test('deve salvar um usuário com sucesso', async ({ assert }) => {
    const dto = {
      name: 'Rigo Caio',
      email: 'rigo@gmail.com'
    }

    const repo = new UserRepository()
    const user =  await repo.create(dto)

    assert.exists(user.id)

    const savedUser = await User.find(user.id)
    assert.exists(savedUser)
    assert.equal(savedUser?.email, 'rigo@gmail.com')
  })

  test('deve listar usuários', async ({ assert }) => {
    const repo = new UserRepository()

    await repo.create({
      name: 'User 1',
      email: 'user1@mail.com',
    })

    const users = await repo.query()

    assert.isArray(users)
    assert.lengthOf(users, 1)
  })
})