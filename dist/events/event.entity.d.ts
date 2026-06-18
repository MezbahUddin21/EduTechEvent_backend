import { User } from '../users/user.entity';
import { Category } from '../categories/category.entity';
import { EventRegistration } from './event-registration.entity';
export declare enum EventStatus {
    DRAFT = "draft",
    PUBLISHED = "published",
    CANCELLED = "cancelled",
    COMPLETED = "completed"
}
export declare enum EventType {
    IN_PERSON = "in_person",
    ONLINE = "online",
    HYBRID = "hybrid"
}
export declare class Event {
    id: string;
    title: string;
    description: string;
    shortDescription: string;
    coverImage: string;
    status: EventStatus;
    eventType: EventType;
    startDate: Date;
    endDate: Date;
    venue: string;
    address: string;
    city: string;
    country: string;
    latitude: number;
    longitude: number;
    onlineUrl: string;
    price: number;
    currency: string;
    maxAttendees: number;
    currentAttendees: number;
    isFeatured: boolean;
    tags: string;
    organizer: User;
    category: Category;
    registrations: EventRegistration[];
    createdAt: Date;
    updatedAt: Date;
}
