// prisma/seed.ts
import { PrismaClient, UserRole } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // 1. Create a Tenant (The Business)
  const tenant = await prisma.tenant.create({
    data: {
      name: 'TechFix Moratuwa',
      slug: 'techfix', // This means they will be at techfix.vantage.lk
      brandColor: '#0ea5e9', // Sky blue
    }
  })

  console.log(`✅ Created Tenant: ${tenant.name} (${tenant.id})`)

  // 2. Create the Owner User
  // Note: In real life, hash the password! For dev, we store plain text temporarily.
  const owner = await prisma.user.create({
    data: {
      email: 'admin@techfix.lk',
      passwordHash: 'securepassword123', // We will fix hashing later
      role: UserRole.OWNER,
      tenantId: tenant.id
    }
  })

  console.log(`✅ Created Owner: ${owner.email}`)

  // 3. Create a Service
  await prisma.service.create({
    data: {
      name: 'Laptop Service',
      durationMin: 120,
      price: 4500.00,
      tenantId: tenant.id
    }
  })

  console.log('✅ Created Service: Laptop Service')
  console.log('🌱 Seeding finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })