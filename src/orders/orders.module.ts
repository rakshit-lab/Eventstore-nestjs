import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Orders } from './orders.entity';
import { EventsHandler } from './events.handler';
import { CreateOrderHandler } from './handlers/create-order.handler';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [CqrsModule ,TypeOrmModule.forFeature([Orders])],
  controllers: [OrdersController],
  providers: [OrdersService ,EventsHandler, CreateOrderHandler]
})
export class OrdersModule {

}
