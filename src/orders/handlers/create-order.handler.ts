import { CreateOrderCommand } from "../commands/create-order.command";
import { ICommandHandler, CommandHandler } from "@nestjs/cqrs";
import { OrdersService } from "../orders.service";

@CommandHandler(CreateOrderCommand)
export class CreateOrderHandler implements ICommandHandler<CreateOrderCommand> {
  constructor(

    private readonly orderService: OrdersService
  ) {}

    async execute(command: CreateOrderCommand) {
      let {id, order_number, description, amount} = command;   
      return this.orderService.addOrder({
        id,
        order_number: order_number.toString(),
        description,
        amount: amount.toString()
      });
    }
}