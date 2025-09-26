export class CreateOrderCommand {
  constructor(
    public readonly id: string,
    public readonly order_number: number | string,
    public readonly description: string,
    public readonly amount: number,
  ) {}
}
