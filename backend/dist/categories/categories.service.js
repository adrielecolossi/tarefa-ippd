var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
let CategoriesService = class CategoriesService {
    filePath = join(process.cwd(), 'data', 'categories.json');
    writeQueue = Promise.resolve();
    async readCategories() {
        const content = await readFile(this.filePath, 'utf-8');
        return JSON.parse(content);
    }
    async saveCategories(categories) {
        const content = JSON.stringify(categories, null, 2);
        this.writeQueue = this.writeQueue.then(() => writeFile(this.filePath, content, 'utf-8'));
        await this.writeQueue;
    }
    async findAll() {
        return this.readCategories();
    }
    async findOne(id) {
        const categories = await this.readCategories();
        const category = categories.find((item) => item.id === id);
        if (!category) {
            throw new NotFoundException('Categoria não encontrada');
        }
        return category;
    }
    async create(dto) {
        const categories = await this.readCategories();
        const category = {
            id: categories.length > 0
                ? Math.max(...categories.map((item) => item.id)) + 1
                : 1,
            imagem: dto.imagem,
            nome: dto.nome,
            status: 1
        };
        categories.push(category);
        await this.saveCategories(categories);
        return category;
    }
    async update(id, dto) {
        const categories = await this.readCategories();
        const index = categories.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new NotFoundException('Categoria não encontrada');
        }
        categories[index] = {
            id,
            imagem: dto.imagem,
            nome: dto.nome,
            status: dto.status,
        };
        await this.saveCategories(categories);
        return categories[index];
    }
    async patch(id, dto) {
        const categories = await this.readCategories();
        const index = categories.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new NotFoundException('Categoria não encontrada');
        }
        categories[index] = {
            ...categories[index],
            ...dto,
            id,
        };
        await this.saveCategories(categories);
        return categories[index];
    }
    async remove(id) {
        const categories = await this.readCategories();
        const filteredCategories = categories.filter((item) => item.id !== id);
        if (filteredCategories.length === categories.length) {
            throw new NotFoundException('Categoria não encontrada');
        }
        await this.saveCategories(filteredCategories);
    }
};
CategoriesService = __decorate([
    Injectable()
], CategoriesService);
export { CategoriesService };
//# sourceMappingURL=categories.service.js.map