import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { Event } from './event.entity';
import { EventRegistration } from './event-registration.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { QueryEventsDto } from './dto/query-events.dto';
import { User } from '../users/user.entity';
export declare class EventsService {
    private readonly eventRepo;
    private readonly registrationRepo;
    private readonly cacheManager;
    constructor(eventRepo: Repository<Event>, registrationRepo: Repository<EventRegistration>, cacheManager: Cache);
    findAll(query: QueryEventsDto): Promise<{
        data: Event[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<Event>;
    getFeatured(): Promise<Event[]>;
    getUpcoming(limit?: number): Promise<Event[]>;
    create(dto: CreateEventDto, organizer: User): Promise<Event>;
    update(id: string, dto: Partial<CreateEventDto>, user: User): Promise<Event>;
    delete(id: string, user: User): Promise<{
        message: string;
    }>;
    register(eventId: string, user: User): Promise<{
        message: string;
        registration: EventRegistration;
    }>;
    unregister(eventId: string, user: User): Promise<{
        message: string;
    }>;
    getUserRegistrations(userId: string): Promise<EventRegistration[]>;
    isRegistered(eventId: string, userId: string): Promise<boolean>;
    private invalidateCache;
    getStats(): Promise<{
        total: number;
        upcoming: number;
    }>;
}
