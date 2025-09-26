import { Injectable, Logger } from '@nestjs/common';
import {
  EventStoreDBClient,
  FORWARDS,
  jsonEvent,
  START,
} from '@eventstore/db-client';

@Injectable()
export class EventsHandler {
  private readonly logger = new Logger(EventsHandler.name);
  private client: EventStoreDBClient;

  constructor() {
    this.client = EventStoreDBClient.connectionString`esdb://localhost:2113?tls=false`;
  }

  async publishUserCreated(user: { id: string; name: string; email: string }) {
    const event = jsonEvent({
      type: 'UserCreated',
      data: user,
    });

    await this.client.appendToStream(`user-${user.id}`, event);
    this.logger.log(`UserCreated event appended for user ${user.id}`);
  }

  async publishUserUpdated(user: {
    userId: string;
    oldEmail: string;
    newEmail: string;
  }) {
    const { userId, oldEmail, newEmail } = user;
    const event = jsonEvent({
      type: 'UserEmailChanged',
      data: {
        id: userId,
        oldEmail,
        newEmail,
        changedAt: new Date().toISOString(),
      },
    });

    await this.client.appendToStream(`user-${userId}`, event);
    this.logger.log(`UserUpdated event appended for user ${userId}`);
  }

  async readUserEvents(userId: string) {
    const events = this.client.readStream(`user-${userId}`, {
      direction: FORWARDS, // For older to newer events
      fromRevision: START, // BigInt(1) For skipping the first event
      maxCount: 100,
    });

    const results: any = [];

    for await (const { event } of events) {
      results.push({
        type: event?.type,
        data: event?.data
      });
    }
    return results;
  }
}
