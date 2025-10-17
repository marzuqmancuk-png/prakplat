const { PrismaClient } = require('../generated/prisma/client'); // ganti ke '@prisma/client' jika pakai default
const router = require('express').Router();
const prisma = new PrismaClient();

/* =========================
   CREATE
========================= */
router.post('/', async (req, res) => {
  try {
    const { title, author, publisher, year } = req.body;

    if (!title || !author || !publisher || !year) {
      return res.status(400).json({
        status: false,
        // message: 'Semua field (title, author, publisher, year) wajib diisi'
         message: 'Semua field (author) wajib diisi'
      });
    }

    const existingBook = await prisma.book.findFirst({
      where: { title }
    });

    if (existingBook) {
      return res.status(400).json({
        status: false,
        message: `Judul buku "${title}" sudah ada`
      });
    }

    const newBook = await prisma.book.create({
      data: {
        title,
        author,
        publisher,
        year: Number(year)
      }
    });

    return res.status(201).json({
      status: true,
      message: 'Buku berhasil ditambahkan',
      data: newBook
    });

  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
});

/* =========================
   READ + SEARCH + PAGINATION
   Query params:
   - search   : string (cari di title/author/publisher, case-insensitive)
   - yearMin  : number (optional)
   - yearMax  : number (optional)
   - page     : number (default 1)
   - limit    : number (default 5)
========================= */
router.get('/', async (req, res) => {
  try {
    const page    = parseInt(req.query.page)  || 1;
    const limit   = parseInt(req.query.limit) || 5;
    const search  = (req.query.search || '').trim();
    const yearMin = req.query.yearMin !== undefined ? Number(req.query.yearMin) : undefined;
    const yearMax = req.query.yearMax !== undefined ? Number(req.query.yearMax) : undefined;

    if ((req.query.yearMin && isNaN(yearMin)) || (req.query.yearMax && isNaN(yearMax))) {
      return res.status(400).json({ status: false, message: 'yearMin/yearMax harus berupa angka' });
    }

    const skip = (page - 1) * limit;

    const andFilters = [];

    if (search) {
      andFilters.push({
        OR: [
          { title:     { contains: search } },     // ← HAPUS mode
          { author:    { contains: search } },     // ← HAPUS mode
          { publisher: { contains: search } },     // ← HAPUS mode
        ]
      });
    }

    if (yearMin !== undefined || yearMax !== undefined) {
      andFilters.push({
        year: {
          gte: yearMin,
          lte: yearMax
        }
      });
    }

    const where = andFilters.length ? { AND: andFilters } : {};

    const [books, totalBooks] = await Promise.all([
      prisma.book.findMany({ where, skip, take: limit, orderBy: { id: 'asc' } }),
      prisma.book.count({ where })
    ]);

    if (books.length === 0) {
      return res.status(404).json({
        status: false,
        message: search
          ? `Buku yang cocok dengan "${search}" tidak ditemukan`
          : 'Data buku tidak ditemukan'
      });
    }

    const totalPages = Math.ceil(totalBooks / limit);

    res.json({
      status: true,
      message: 'Berhasil mengambil data buku',
      data: books,
      pagination: {
        currentPage: page,
        totalPages,
        totalData: totalBooks,
        limitPerPage: limit
      }
    });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
});

/* =========================
   UPDATE
========================= */
router.put('/:id', async (req, res) => {
  try {
    const bookId = Number(req.params.id);
    const { title, author, publisher, year } = req.body;

    const existingBook = await prisma.book.findUnique({ where: { id: bookId } });
    if (!existingBook) {
      return res.status(404).json({ status: false, message: 'Buku tidak ditemukan' });
    }

    if (title && title !== existingBook.title) {
      const duplicate = await prisma.book.findFirst({
        where: { title, NOT: { id: bookId } }
      });
      if (duplicate) {
        return res.status(400).json({
          status: false,
          message: 'Judul buku sudah digunakan oleh buku lain'
        });
      }
    }

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (author !== undefined) updateData.author = author;
    if (publisher !== undefined) updateData.publisher = publisher;
    if (year !== undefined) {
      const parsedYear = Number(year);
      if (isNaN(parsedYear)) {
        return res.status(400).json({ status: false, message: 'Field year harus berupa angka' });
      }
      updateData.year = parsedYear;
    }

    const updatedBook = await prisma.book.update({
      where: { id: bookId },
      data: updateData
    });

    res.json({ status: true, message: 'Buku berhasil diperbarui', data: updatedBook });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
});

/* =========================
   DELETE
========================= */
router.delete('/:id', async (req, res) => {
  try {
    const bookId = Number(req.params.id);
    const existingBook = await prisma.book.findUnique({ where: { id: bookId } });

    if (!existingBook) {
      return res.status(404).json({ status: false, message: 'Buku tidak ditemukan' });
    }

    await prisma.book.delete({ where: { id: bookId } });

    res.json({ status: true, message: 'Buku berhasil dihapus.' });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
});

module.exports = router;
