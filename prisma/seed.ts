import { AdminRole, BookStatus, BookType, PdfStatus, PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth/password";
import {
  REAL_AUTHORS,
  REAL_BOOKS_8,
  REAL_GRADES,
  REAL_SUBJECTS,
} from "../src/lib/catalog-8-klas";
import { REAL_GDZ_BY_BOOK_SLUG } from "../src/lib/gdz-data";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding RMHA database with real 8th grade catalog...");

  // 1. Класи (1-11)
  const gradeMap = new Map<number, string>();
  for (const grade of REAL_GRADES) {
    const row = await prisma.grade.upsert({
      where: { number: grade.number },
      update: { slug: grade.slug, name: grade.name },
      create: { number: grade.number, slug: grade.slug, name: grade.name },
    });
    gradeMap.set(grade.number, row.id);
  }

  // 2. Предмети (25 предметів 8 класу)
  const subjectMap = new Map<string, string>();
  for (const subject of REAL_SUBJECTS) {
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

  // 3. Автори
  const authorMap = new Map<string, string>();
  for (const author of REAL_AUTHORS) {
    const row = await prisma.author.upsert({
      where: { slug: author.slug },
      update: { name: author.name },
      create: { name: author.name, slug: author.slug },
    });
    authorMap.set(author.name, row.id);
  }

  // 4. Книги (86 реальних підручників 8 класу 2025)
  for (const book of REAL_BOOKS_8) {
    const subjectId = subjectMap.get(book.subjectSlug);
    if (!subjectId) continue;

    const savedBook = await prisma.book.upsert({
      where: { slug: book.slug },
      update: {
        title: book.title,
        type: book.type as BookType,
        year: book.year,
        part: book.part,
        description: book.description,
        status: BookStatus.PUBLISHED,
        pdfUrl: `/api/books/${book.slug}/pdf`,
        subjectId,
      },
      create: {
        title: book.title,
        slug: book.slug,
        type: book.type as BookType,
        year: book.year,
        part: book.part,
        description: book.description,
        status: BookStatus.PUBLISHED,
        pdfUrl: `/api/books/${book.slug}/pdf`,
        pdfStatus: PdfStatus.NONE,
        viewsCount: book.viewsCount,
        subjectId,
      },
    });

    await prisma.bookGrade.deleteMany({ where: { bookId: savedBook.id } });
    for (const gradeNumber of book.gradeNumbers) {
      const gradeId = gradeMap.get(gradeNumber);
      if (gradeId) {
        await prisma.bookGrade.create({
          data: { bookId: savedBook.id, gradeId },
        });
      }
    }

    await prisma.bookAuthor.deleteMany({ where: { bookId: savedBook.id } });
    for (let i = 0; i < book.authorNames.length; i += 1) {
      const authorId = authorMap.get(book.authorNames[i]);
      if (authorId) {
        await prisma.bookAuthor.create({
          data: { bookId: savedBook.id, authorId, sortOrder: i },
        });
      }
    }

    // Реальні ГДЗ для відповідної книги (якщо завдань ще немає)
    const gdzData = REAL_GDZ_BY_BOOK_SLUG.get(book.slug);
    if (gdzData) {
      const existingTasks = await prisma.gdzTask.count({ where: { bookId: savedBook.id } });
      if (existingTasks === 0) {
        let taskOrder = 0;
        for (let sIdx = 0; sIdx < gdzData.sections.length; sIdx += 1) {
          const sec = gdzData.sections[sIdx];
          const savedSection = await prisma.gdzSection.create({
            data: { bookId: savedBook.id, title: sec.title, sortOrder: sIdx },
          });
          for (const t of sec.tasks) {
            await prisma.gdzTask.create({
              data: {
                bookId: savedBook.id,
                sectionId: savedSection.id,
                number: t.number,
                slug: t.slug,
                bookPage: t.bookPage,
                textMarkdown: t.textMarkdown,
                sortOrder: taskOrder,
              },
            });
            taskOrder += 1;
          }
        }
      }
    }
  }

  // 5. Перший SUPER_ADMIN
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

  console.log(
    `Seed completed: ${REAL_GRADES.length} grades, ${REAL_SUBJECTS.length} subjects, ${REAL_BOOKS_8.length} real books, admin: ${adminEmail}`
  );
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
