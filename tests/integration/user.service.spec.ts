import Database from "@ioc:Adonis/Lucid/Database"
import { test } from "@japa/runner"
import { UserRepository } from "App/src/infrastructure/user.repository"
import { UserService } from "App/src/service/user.service"

test.group('UserService Integration', (group) => {
  group.each.setup(async () => {
    await Database.beginGlobalTransaction()
    return async () => {
      await Database.rollbackGlobalTransaction()
    }
  })

  test('deve listar usuários via service', async ({ assert }) => {
    const repo = new UserRepository()
    const service = new UserService(repo)

    await repo.create({
      name: 'Rigo Caio',
      email: 'rigo@gmail.com',
    })

    const users = await service.query()

    assert.isArray(users)
    assert.lengthOf(users, 1)
    assert.equal(users[0].email, 'rigo@gmail.com')
  })
})