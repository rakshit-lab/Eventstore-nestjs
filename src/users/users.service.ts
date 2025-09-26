import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './users.entity';
import { Repository } from 'typeorm';
import { EventsHandler } from './events.handler';

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(Users) private repo: Repository<Users>,
        private readonly eventsHandler: EventsHandler
    ) {}

    async createUser(name: string, email: string): Promise<Users> {
        try {
            const existing = await this.repo.findOne({ where: { email } });
            if (existing) {
                throw new BadRequestException(`User with email ${email} already exists`);
            }
    
            const user = this.repo.create({ name, email });
            const saved = await this.repo.save(user);
    
            await this.eventsHandler.publishUserCreated(saved);

            return saved;
        } catch (error) {
            throw new InternalServerErrorException('Failed to create user', error.message);
        }
    }

    async findAll(): Promise<Users[]> {
        return this.repo.find();
    }

    async changeEmail(id: string, newEmail: string): Promise<Users> {
        try {
            const user = await this.repo.findOne({ where: { id } });
            if (!user) {
                throw new BadRequestException(`User with id ${id} not found`);
            }
    
            const oldEmail = user.email;    
            user.email = newEmail;
    
            const saved = await this.repo.save(user);
    
            await this.eventsHandler.publishUserUpdated({userId : id, oldEmail : oldEmail, newEmail : newEmail});
    
            return saved;
        } catch (error) {
            throw new InternalServerErrorException('Failed to change email', error.message);
        }
    }

    async getUserHistory(userId: string) {
        return this.eventsHandler.readUserEvents(userId);
    }

}
