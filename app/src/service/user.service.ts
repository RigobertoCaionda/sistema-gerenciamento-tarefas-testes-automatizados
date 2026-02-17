import { UserRepository } from "../infrastructure/user.repository";

export class UserService {
    constructor(private userRepository: UserRepository) {}

    async query() {
        return await this.userRepository.query();
    }
}