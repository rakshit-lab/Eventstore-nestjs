import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { Users } from './users.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventsHandler } from './events.handler';

@Module({
  imports: [TypeOrmModule.forFeature([Users])],
  providers: [UsersService,EventsHandler],
  controllers: [UsersController]
})
export class UsersModule {
  
}
