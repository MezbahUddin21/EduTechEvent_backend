import { EventStatus, EventType } from '../event.entity';
export declare class QueryEventsDto {
    search?: string;
    categoryId?: string;
    status?: EventStatus;
    eventType?: EventType;
    city?: string;
    startFrom?: string;
    startTo?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
    featured?: string;
}
