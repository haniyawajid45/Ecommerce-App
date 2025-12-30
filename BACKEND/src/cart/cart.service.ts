import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async getCartItems() {
    return this.prisma.cartItem.findMany({
      include: { product: true },
      orderBy: { addedAt: 'desc' }
    });
  }

  async addToCart(productId: number, quantity = 1) {
    const existing = await this.prisma.cartItem.findFirst({ where: { productId } });
    if (existing) {
      return this.prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity }
      });
    }
    return this.prisma.cartItem.create({
      data: { productId, quantity }
    });
  }

  async removeFromCart(productId: number) {
    const item = await this.prisma.cartItem.findFirst({ where: { productId } });
    if (!item) return null;
    return this.prisma.cartItem.delete({ where: { id: item.id } });
  }

  async clearCart() {
    return this.prisma.cartItem.deleteMany({});
  }
}
