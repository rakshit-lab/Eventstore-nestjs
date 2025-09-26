import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() body: { name: string; email: string }) {
    return this.usersService.createUser(body.name, body.email);
  }

  @Put(':id')
  async changeEmail(@Param('id') id: string, @Body() body: { email: string }) {
    return this.usersService.changeEmail(id, body.email);
  }

  @Get()
  async getAll(){
    return this.usersService.findAll();
  }

  @Get('history/:id')
  async getUserHistory(@Param('id') id: string) {
    return this.usersService.getUserHistory(id);
  }
}
