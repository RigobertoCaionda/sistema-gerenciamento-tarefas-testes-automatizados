import User from "App/Models/User";

export class UserRepository {
    async query() {
        return await User.query()
    }

    async create(userDto) {
        return await User.create(userDto)
    }
}