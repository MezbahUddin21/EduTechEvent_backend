"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cache_manager_1 = require("@nestjs/cache-manager");
const event_entity_1 = require("./event.entity");
const event_registration_entity_1 = require("./event-registration.entity");
const user_entity_1 = require("../users/user.entity");
let EventsService = class EventsService {
    constructor(eventRepo, registrationRepo, cacheManager) {
        this.eventRepo = eventRepo;
        this.registrationRepo = registrationRepo;
        this.cacheManager = cacheManager;
    }
    async findAll(query) {
        const cacheKey = `events:list:${JSON.stringify(query)}`;
        const cached = (await this.cacheManager.get(cacheKey));
        if (cached)
            return cached;
        const { search, categoryId, status, eventType, city, startFrom, startTo, minPrice, maxPrice, page = 1, limit = 12, sortBy = 'startDate', sortOrder = 'ASC', featured, } = query;
        const qb = this.eventRepo
            .createQueryBuilder('event')
            .leftJoinAndSelect('event.organizer', 'organizer')
            .leftJoinAndSelect('event.category', 'category')
            .select([
            'event', 'organizer.id', 'organizer.name', 'organizer.avatar',
            'category.id', 'category.name', 'category.icon', 'category.color',
        ]);
        if (search) {
            qb.andWhere('(LOWER(event.title) LIKE :search OR LOWER(event.description) LIKE :search OR LOWER(event.city) LIKE :search)', { search: `%${search.toLowerCase()}%` });
        }
        if (categoryId)
            qb.andWhere('event.category.id = :categoryId', { categoryId });
        if (status)
            qb.andWhere('event.status = :status', { status });
        else
            qb.andWhere('event.status = :status', { status: event_entity_1.EventStatus.PUBLISHED });
        if (eventType)
            qb.andWhere('event.eventType = :eventType', { eventType });
        if (city)
            qb.andWhere('LOWER(event.city) LIKE :city', { city: `%${city.toLowerCase()}%` });
        if (startFrom)
            qb.andWhere('event.startDate >= :startFrom', { startFrom });
        if (startTo)
            qb.andWhere('event.startDate <= :startTo', { startTo });
        if (minPrice !== undefined)
            qb.andWhere('event.price >= :minPrice', { minPrice });
        if (maxPrice !== undefined)
            qb.andWhere('event.price <= :maxPrice', { maxPrice });
        if (featured === 'true')
            qb.andWhere('event.isFeatured = true');
        const validSortFields = ['startDate', 'createdAt', 'price', 'title'];
        const sortField = validSortFields.includes(sortBy) ? sortBy : 'startDate';
        qb.orderBy(`event.${sortField}`, sortOrder === 'DESC' ? 'DESC' : 'ASC');
        const skip = (page - 1) * limit;
        qb.skip(skip).take(limit);
        const [events, total] = await qb.getManyAndCount();
        const result = {
            data: events,
            meta: {
                total,
                page: Number(page),
                limit: Number(limit),
                totalPages: Math.ceil(total / limit),
            },
        };
        await this.cacheManager.set(cacheKey, result, 60 * 2);
        return result;
    }
    async findOne(id) {
        const cacheKey = `events:detail:${id}`;
        const cached = (await this.cacheManager.get(cacheKey));
        if (cached)
            return cached;
        const event = await this.eventRepo.findOne({
            where: { id },
            relations: ['organizer', 'category'],
        });
        if (!event)
            throw new common_1.NotFoundException(`Event #${id} not found`);
        await this.cacheManager.set(cacheKey, event, 60 * 5);
        return event;
    }
    async getFeatured() {
        const cacheKey = 'events:featured';
        const cached = (await this.cacheManager.get(cacheKey));
        if (cached)
            return cached;
        const events = await this.eventRepo.find({
            where: { isFeatured: true, status: event_entity_1.EventStatus.PUBLISHED },
            relations: ['organizer', 'category'],
            order: { startDate: 'ASC' },
            take: 6,
        });
        await this.cacheManager.set(cacheKey, events, 60 * 10);
        return events;
    }
    async getUpcoming(limit = 8) {
        const now = new Date();
        const events = await this.eventRepo
            .createQueryBuilder('event')
            .leftJoinAndSelect('event.organizer', 'organizer')
            .leftJoinAndSelect('event.category', 'category')
            .where('event.status = :status', { status: event_entity_1.EventStatus.PUBLISHED })
            .andWhere('event.startDate > :now', { now })
            .orderBy('event.startDate', 'ASC')
            .take(limit)
            .getMany();
        return events;
    }
    async create(dto, organizer) {
        const event = this.eventRepo.create({
            ...dto,
            startDate: new Date(dto.startDate),
            endDate: new Date(dto.endDate),
            tags: dto.tags ? JSON.stringify(dto.tags) : null,
            organizer,
            category: { id: dto.categoryId },
            status: event_entity_1.EventStatus.PUBLISHED,
        });
        const saved = await this.eventRepo.save(event);
        await this.invalidateCache();
        return saved;
    }
    async update(id, dto, user) {
        const event = await this.findOne(id);
        if (event.organizer.id !== user.id && user.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException('You can only edit your own events');
        }
        const updates = { ...dto };
        if (dto.startDate)
            updates.startDate = new Date(dto.startDate);
        if (dto.endDate)
            updates.endDate = new Date(dto.endDate);
        if (dto.tags)
            updates.tags = JSON.stringify(dto.tags);
        if (dto.categoryId) {
            updates.category = { id: dto.categoryId };
            delete updates.categoryId;
        }
        await this.eventRepo.update(id, updates);
        await this.cacheManager.del(`events:detail:${id}`);
        await this.invalidateCache();
        return this.eventRepo.findOne({ where: { id }, relations: ['organizer', 'category'] });
    }
    async delete(id, user) {
        const event = await this.findOne(id);
        if (event.organizer.id !== user.id && user.role !== user_entity_1.UserRole.ADMIN) {
            throw new common_1.ForbiddenException('You can only delete your own events');
        }
        await this.eventRepo.delete(id);
        await this.cacheManager.del(`events:detail:${id}`);
        await this.invalidateCache();
        return { message: 'Event deleted successfully' };
    }
    async register(eventId, user) {
        const event = await this.findOne(eventId);
        if (event.maxAttendees && event.currentAttendees >= event.maxAttendees) {
            throw new common_1.BadRequestException('This event is fully booked');
        }
        const existing = await this.registrationRepo.findOne({
            where: { user: { id: user.id }, event: { id: eventId } },
        });
        if (existing)
            throw new common_1.BadRequestException('Already registered for this event');
        const registration = this.registrationRepo.create({
            user,
            event: { id: eventId },
            status: event_registration_entity_1.RegistrationStatus.CONFIRMED,
        });
        await this.registrationRepo.save(registration);
        await this.eventRepo.increment({ id: eventId }, 'currentAttendees', 1);
        await this.cacheManager.del(`events:detail:${eventId}`);
        return { message: 'Successfully registered!', registration };
    }
    async unregister(eventId, user) {
        const registration = await this.registrationRepo.findOne({
            where: { user: { id: user.id }, event: { id: eventId } },
        });
        if (!registration)
            throw new common_1.NotFoundException('Registration not found');
        await this.registrationRepo.delete(registration.id);
        await this.eventRepo.decrement({ id: eventId }, 'currentAttendees', 1);
        await this.cacheManager.del(`events:detail:${eventId}`);
        return { message: 'Successfully unregistered' };
    }
    async getUserRegistrations(userId) {
        return this.registrationRepo.find({
            where: { user: { id: userId } },
            relations: ['event', 'event.category', 'event.organizer'],
            order: { registeredAt: 'DESC' },
        });
    }
    async isRegistered(eventId, userId) {
        const reg = await this.registrationRepo.findOne({
            where: { user: { id: userId }, event: { id: eventId } },
        });
        return !!reg;
    }
    async invalidateCache() {
        await this.cacheManager.del('events:featured');
    }
    async getStats() {
        const total = await this.eventRepo.count({ where: { status: event_entity_1.EventStatus.PUBLISHED } });
        const upcoming = await this.eventRepo
            .createQueryBuilder('e')
            .where('e.startDate > :now', { now: new Date() })
            .andWhere('e.status = :status', { status: event_entity_1.EventStatus.PUBLISHED })
            .getCount();
        return { total, upcoming };
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(event_entity_1.Event)),
    __param(1, (0, typeorm_1.InjectRepository)(event_registration_entity_1.EventRegistration)),
    __param(2, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository, Object])
], EventsService);
//# sourceMappingURL=events.service.js.map