import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Seed Role
  await prisma.role.createMany({
    data: [
      { name: "SUPER_ADMIN" },
      { name: "ADMIN_ASET" },
      { name: "PIMPINAN" },
      { name: "PETUGAS_UNIT" },
    ],
    skipDuplicates: true,
  });

  // Cari role SUPER_ADMIN
  const superAdminRole = await prisma.role.findUnique({
    where: {
      name: "SUPER_ADMIN",
    },
  });

  if (!superAdminRole) {
    throw new Error("Role SUPER_ADMIN tidak ditemukan");
  }

  // Cek admin sudah ada atau belum
  const existingAdmin = await prisma.user.findUnique({
    where: {
      email: "admin@sima.local",
    },
  });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await prisma.user.create({
      data: {
        name: "Administrator",
        email: "admin@sima.local",
        password: hashedPassword,
        roleId: superAdminRole.id,
      },
    });

    console.log("Admin berhasil dibuat");
  } else {
    console.log("Admin sudah ada");
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });