import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';

@Injectable()
export class StoresService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(dto: CreateStoreDto) {
    return this.prisma.store.create({
      data: dto,
    });
  }

  async findAll(
    search?: string,
    page = 1,
    limit = 10,
  ) {
    const skip = (page - 1) * limit;

    return this.prisma.store.findMany({
      where: search
        ? {
            OR: [
              {
                name: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
              {
                address: {
                  contains: search,
                  mode: 'insensitive',
                },
              },
            ],
          }
        : {},
      skip,
      take: limit,
      include: {
        ratings: true,
      },
    });
  }

  async findOne(id: string) {
    const store =
      await this.prisma.store.findUnique({
        where: { id },
        include: {
          ratings: true,
        },
      });

    if (!store) {
      throw new NotFoundException(
        'Store not found',
      );
    }

    return store;
  }

  async update(
    id: string,
    dto: UpdateStoreDto,
  ) {
    await this.findOne(id);

    return this.prisma.store.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.store.delete({
      where: { id },
    });
  }
}