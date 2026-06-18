import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { QueryEventsDto } from './dto/query-events.dto';
export declare class EventsController {
    private readonly eventsService;
    constructor(eventsService: EventsService);
    findAll(query: QueryEventsDto): Promise<{
        data: import("./event.entity").Event[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getFeatured(): Promise<import("./event.entity").Event[]>;
    getUpcoming(limit?: string): Promise<import("./event.entity").Event[]>;
    getStats(): Promise<{
        total: number;
        upcoming: number;
    }>;
    findOne(id: string, req: any): Promise<import("./event.entity").Event & {
        isRegistered: boolean;
    }>;
    create(dto: CreateEventDto, req: any): Promise<import("./event.entity").Event>;
    update(id: string, dto: Partial<CreateEventDto>, req: any): Promise<import("./event.entity").Event>;
    delete(id: string, req: any): Promise<{
        message: string;
    }>;
    register(id: string, req: any): Promise<{
        message: string;
        registration: import("./event-registration.entity").EventRegistration;
    }>;
    unregister(id: string, req: any): Promise<{
        message: string;
    }>;
}
