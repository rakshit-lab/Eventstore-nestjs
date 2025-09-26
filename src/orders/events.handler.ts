import { EventStoreDBClient, jsonEvent } from "@eventstore/db-client";
import { Injectable, Logger } from "@nestjs/common";

@Injectable()
export class EventsHandler {

    private readonly logger = new Logger(EventsHandler.name);
    private client: EventStoreDBClient;

    constructor() {
        this.client = EventStoreDBClient.connectionString`esdb://localhost:2113?tls=false`;
    }
    
    async publishOrderCreated(input:any) {
        const event = jsonEvent({
        type: 'OrderAdded',
        data: input
        });

        await this.client.appendToStream(`order-${input.id}`, event);
        this.logger.log(`OrderAdded event appended for order ${input.id}`);
    }
}