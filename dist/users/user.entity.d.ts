import { Event } from '../events/event.entity';
import { EventRegistration } from '../events/event-registration.entity';
export declare enum UserRole {
    USER = "user",
    ORGANIZER = "organizer",
    ADMIN = "admin"
}
export declare class User {
    id: string;
    email: string;
    name: string;
    password: string;
    role: UserRole;
    avatar: string;
    bio: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    organizedEvents: Event[];
    registrations: EventRegistration[];
}
