import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Orders } from './orders.entity';
import { Repository } from 'typeorm';
import { EventsHandler } from './events.handler';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Orders) private repo: Repository<Orders>,
    private readonly eventsHandler: EventsHandler
  ) {}

  async addOrder(input: Orders): Promise<Orders> {
    try {
      const order = this.repo.create(input);
      const saved = await this.repo.save(order);
      await this.eventsHandler.publishOrderCreated(saved);
      return saved;
    } catch (error) {
      console.log("🚀 ~ OrdersService ~ addOrder ~ error:", error)
      throw new Error('Failed to add order', { cause: error });
    }
  }
}
