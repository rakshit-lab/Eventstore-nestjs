import { Body, Controller, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderCommand } from './commands/create-order.command';
import { CommandBus } from '@nestjs/cqrs';

@Controller('orders')
export class OrdersController {

    constructor(private readonly orderService: OrdersService,
        private readonly commandBus: CommandBus
    ) {}
    
    @Post()
    async addOrder(@Body() body: any) {
        return this.commandBus.execute(
      new CreateOrderCommand(
        body.id,
        body.order_number,
        body.description,
        body.amount,
      ),
    );
    }
    
}
