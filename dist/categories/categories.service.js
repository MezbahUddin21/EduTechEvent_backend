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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cache_manager_1 = require("@nestjs/cache-manager");
const category_entity_1 = require("./category.entity");
let CategoriesService = class CategoriesService {
    constructor(categoryRepo, cacheManager) {
        this.categoryRepo = categoryRepo;
        this.cacheManager = cacheManager;
    }
    async findAll() {
        const cacheKey = 'categories:all';
        const cached = await this.cacheManager.get(cacheKey);
        if (cached)
            return cached;
        const categories = await this.categoryRepo.find({
            where: { isActive: true },
            order: { name: 'ASC' },
        });
        await this.cacheManager.set(cacheKey, categories, 60 * 30);
        return categories;
    }
    async seed() {
        const existing = await this.categoryRepo.count();
        if (existing > 0)
            return;
        const defaults = [
            { name: 'Music', icon: '🎵', color: '#7C3AED' },
            { name: 'Technology', icon: '💻', color: '#2563EB' },
            { name: 'Sports', icon: '⚽', color: '#16A34A' },
            { name: 'Arts & Culture', icon: '🎨', color: '#DC2626' },
            { name: 'Food & Drink', icon: '🍕', color: '#F59E0B' },
            { name: 'Business', icon: '💼', color: '#0891B2' },
            { name: 'Health & Wellness', icon: '🧘', color: '#059669' },
            { name: 'Education', icon: '📚', color: '#7C3AED' },
            { name: 'Networking', icon: '🤝', color: '#DB2777' },
            { name: 'Comedy', icon: '😂', color: '#EA580C' },
        ];
        const categories = defaults.map((d) => this.categoryRepo.create(d));
        await this.categoryRepo.save(categories);
        await this.cacheManager.del('categories:all');
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [typeorm_2.Repository, Object])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map