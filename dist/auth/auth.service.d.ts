import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { RegisterDto, LoginDto } from './dto/auth.dto';
export declare class AuthService {
    private readonly userRepo;
    private readonly jwtService;
    constructor(userRepo: Repository<User>, jwtService: JwtService);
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
    getProfile(userId: string): Promise<{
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
    private generateToken;
}
