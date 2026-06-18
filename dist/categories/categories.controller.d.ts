import { OnModuleInit } from '@nestjs/common';
import { CategoriesService } from './categories.service';
export declare class CategoriesController implements OnModuleInit {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    onModuleInit(): Promise<void>;
    findAll(): Promise<unknown>;
}
