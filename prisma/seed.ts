import { PrismaClient, AdminRole, BookStatus, BookType } from "@prisma/client";
import { hashPassword } from "../src/lib/auth/password";
import {
  DEMO_AUTHORS,
  DEMO_BOOKS,
  DEMO_GRADES,
  DEMO_PUBLISHERS,
  DEMO_SUBJECTS,
} from "../src/lib/demo-data";
import { slugifyUk } from "../src/lib/translit";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding RMHA database...");

  // 1. Класи (1-11)
  const gradeMap = new Map<number, string>();
  for (const grade of DEMO_GRADES) {
    const row = await prisma.grade.upsert({
      where: { number: grade.number },
      update: { slug: grade.slug, name: grade.name },
      create: { number: grade.number, slug: grade.slug, name: grade.name },
    });
    gradeMap.set(grade.number, row.id);
  }

  // 2. Предмети
  const subjectMap = new Map<string, string>();
  for (const subject of DEMO_SUBJECTS) {
    const row = await prisma.subject.upsert({
      where: { slug: subject.slug },
      update: {
        name: subject.name,
        color: subject.color,
        icon: subject.icon,
        sortOrder: subject.sortOrder,
      },
      create: {
        name: subject.name,
        slug: subject.slug,
        color: subject.color,
        icon: subject.icon,
        sortOrder: subject.sortOrder,
      },
    });
    subjectMap.set(subject.slug, row.id);
  }

  // 3. Видавництва
  const publisherMap = new Map<string, string>();
  for (const pubName of DEMO_PUBLISHERS) {
    const slug = slugifyUk(pubName);
    const row = await prisma.publisher.upsert({
      where: { slug },
      update: { name: pubName },
      create: { name: pubName, slug },
    });
    publisherMap.set(pubName, row.id);
  }

  // 4. Автори
  const authorMap = new Map<string, string>();
  for (const authorName of DEMO_AUTHORS) {
    const slug = slugifyUk(authorName);
    const row = await prisma.author.upsert({
      where: { slug },
      update: { name: authorName },
      create: { name: authorName, slug },
    });
    authorMap.set(authorName, row.id);
  }

  // 5. Книги 8 класу + розділи + ГДЗ
  for (const book of DEMO_BOOKS) {
    const subjectId = subjectMap.get(book.subjectSlug);
    if (!subjectId) continue;

    const publisherId = publisherMap.get(book.publisherName) ?? null;
    const savedBook = await prisma.book.upsert({
      where: { slug: book.slug },
      update: {
        title: book.title,
        type: book.type as BookType,
        year: book.year,
        part: book.part ?? null,
        description: book.description,
        status: BookStatus.PUBLISHED,
        subjectId,
        publisherId,
      },
      create: {
        title: book.title,
        slug: book.slug,
        type: book.type as BookType,
        year: book.year,
        part: book.part ?? null,
        description: book.description,
        status: BookStatus.PUBLISHED,
        viewsCount: book.viewsCount,
        subjectId,
        publisherId,
      },
    });

    // Класи книги
    await prisma.bookGrade.deleteMany({ where: { bookId: savedBook.id } });
    for (const gradeNumber of book.gradeNumbers) {
      const gradeId = gradeMap.get(gradeNumber);
      if (gradeId) {
        await prisma.bookGrade.create({
          data: { bookId: savedBook.id, gradeId },
        });
      }
    }

    // Автори книги
    await prisma.bookAuthor.deleteMany({ where: { bookId: savedBook.id } });
    for (let i = 0; i < book.authorNames.length; i += 1) {
      const authorId = authorMap.get(book.authorNames[i]);
      if (authorId) {
        await prisma.bookAuthor.create({
          data: { bookId: savedBook.id, authorId, sortOrder: i },
        });
      }
    }

    // Розділи й ГДЗ-завдання (створюємо тільки якщо ще порожньо)
    const existingTasks = await prisma.gdzTask.count({ where: { bookId: savedBook.id } });
    if (existingTasks === 0) {
      const sectionMap = new Map<string, string>();
      for (let i = 0; i < book.sections.length; i += 1) {
        const title = book.sections[i];
        const sec = await prisma.gdzSection.create({
          data: { bookId: savedBook.id, title, sortOrder: i },
        });
        sectionMap.set(title, sec.id);
      }

      for (let i = 0; i < book.tasks.length; i += 1) {
        const task = book.tasks[i];
        await prisma.gdzTask.create({
          data: {
            bookId: savedBook.id,
            sectionId: sectionMap.get(task.sectionTitle) ?? null,
            number: task.number,
            slug: task.slug,
            bookPage: task.bookPage,
            textMarkdown: task.textMarkdown,
            sortOrder: i,
          },
        });
      }
    }
  }

  // 6. Перший SUPER_ADMIN
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@rmha.local").trim().toLowerCase();
  const adminName = process.env.ADMIN_NAME || "Головний адміністратор";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin12345!";
  const passwordHash = await hashPassword(adminPassword);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { name: adminName, role: AdminRole.SUPER_ADMIN },
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: AdminRole.SUPER_ADMIN,
    },
  });

  console.log(`Seed completed: ${DEMO_GRADES.length} grades, ${DEMO_SUBJECTS.length} subjects, ${DEMO_BOOKS.length} books (8th grade), admin: ${adminEmail}`);
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
