import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.product.findMany();
  if (existing.length > 0) {
    console.log('Products already seeded.');
    return;
  }

  const products = [
    {
      name: "Chanel No. 5",
      description: "A timeless fragrance for women",
      price: 120.0,
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop&q=80"
    },
    {
      name: "Dior Sauvage",
      description: "A robust, fresh fragrance for men",
      price: 95.0,
      image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&h=800&fit=crop&q=80"
    },
    {
      name: "Gucci Flora",
      description: "Floral notes for a refreshing experience",
      price: 110.0,
      image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=800&fit=crop&q=80"
    }
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }

  console.log('Seeded products.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
