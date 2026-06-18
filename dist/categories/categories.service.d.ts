import { Repository } from 'typeorm';
import { Cache } from 'cache-manager';
import { Category } from './category.entity';
export declare class CategoriesService {
    private readonly categoryRepo;
    private readonly cacheManager;
    constructor(categoryRepo: Repository<Category>, cacheManager: Cache);
    findAll(): Promise<unknown>;
    seed(): Promise<void>;
}
