import { Event } from '../events/event.entity';
export declare class Category {
    id: string;
    name: string;
    description: string;
    icon: string;
    color: string;
    isActive: boolean;
    createdAt: Date;
    events: Event[];
}
