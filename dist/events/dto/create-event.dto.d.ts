import { EventType } from '../event.entity';
export declare class CreateEventDto {
    title: string;
    description: string;
    shortDescription?: string;
    coverImage?: string;
    eventType?: EventType;
    startDate: string;
    endDate: string;
    venue?: string;
    address?: string;
    city?: string;
    country?: string;
    latitude?: number;
    longitude?: number;
    onlineUrl?: string;
    price?: number;
    currency?: string;
    maxAttendees?: number;
    isFeatured?: boolean;
    tags?: string[];
    categoryId: string;
}
