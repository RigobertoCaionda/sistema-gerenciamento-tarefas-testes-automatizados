import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import { UserRepository } from 'App/src/infrastructure/user.repository';
import { UserService } from 'App/src/service/user.service';

export default class UsersController {
    constructor(private userService: UserService) {
        this.userService = new UserService(new UserRepository())
    }

    async index({ response }: HttpContextContract) {
        const users = await this.userService.query()
        return response.ok(users)
    }
}
