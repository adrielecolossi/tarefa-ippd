import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
export interface Category {
    id: number;
    imagem: string | undefined;
    nome: string | undefined;
    status: number;
}
export declare class CategoriesService {
    private readonly filePath;
    private writeQueue;
    private readCategories;
    private saveCategories;
    findAll(): Promise<Category[]>;
    findOne(id: number): Promise<Category>;
    create(dto: CreateCategoryDto): Promise<Category>;
    update(id: number, dto: UpdateCategoryDto): Promise<Category>;
    patch(id: number, dto: Partial<UpdateCategoryDto>): Promise<Category>;
    remove(id: number): Promise<void>;
}
