import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';

@Injectable()
export class RatingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateRatingDto) {
    const existing = await this.prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId: dto.userId,
          storeId: dto.storeId,
        },
      },
    });

    if (existing) {
      throw new BadRequestException(
        'You have already rated this store',
      );
    }

    return this.prisma.rating.create({
      data: dto,
    });
  }

  async getStoreRatings(storeId: string) {
    return this.prisma.rating.findMany({
      where: { storeId },
      include: {
        user: true,
      },
    });
  }

  async update(id: string, dto: UpdateRatingDto) {
    const rating = await this.prisma.rating.findUnique({
      where: { id },
    });

    if (!rating) {
      throw new NotFoundException('Rating not found');
    }

    return this.prisma.rating.update({
      where: { id },
      data: dto,
    });
  }
}