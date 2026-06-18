import { User } from '../users/user.entity';
import { Event } from './event.entity';
export declare enum RegistrationStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    CANCELLED = "cancelled",
    WAITLISTED = "waitlisted"
}
export declare class EventRegistration {
    id: string;
    user: User;
    event: Event;
    status: RegistrationStatus;
    notes: string;
    registeredAt: Date;
}
