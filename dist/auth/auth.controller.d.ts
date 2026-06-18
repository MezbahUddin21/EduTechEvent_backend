import { AuthService } from './auth.service';
import { RegisterDto, LoginDto } from './dto/auth.dto';
import { EventsService } from '../events/events.service';
export declare class AuthController {
    private readonly authService;
    private readonly eventsService;
    constructor(authService: AuthService, eventsService: EventsService);
    register(dto: RegisterDto): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: import("../users/user.entity").UserRole;
            avatar: string;
            bio: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            organizedEvents: import("../events/event.entity").Event[];
            registrations: import("../events/event-registration.entity").EventRegistration[];
        };
        token: string;
    }>;
    login(dto: LoginDto): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            role: import("../users/user.entity").UserRole;
            avatar: string;
            bio: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            organizedEvents: import("../events/event.entity").Event[];
            registrations: import("../events/event-registration.entity").EventRegistration[];
        };
        token: string;
    }>;
    getProfile(req: any): Promise<{
        id: string;
        email: string;
        name: string;
        role: import("../users/user.entity").UserRole;
        avatar: string;
        bio: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        organizedEvents: import("../events/event.entity").Event[];
        registrations: import("../events/event-registration.entity").EventRegistration[];
    }>;
    getMyRegistrations(req: any): Promise<import("../events/event-registration.entity").EventRegistration[]>;
}
