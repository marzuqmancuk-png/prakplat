const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

// CREATE (POST)
exports.create = async (req, res) => {
  try {
    const data = await prisma.ratings.create({
      data: req.body,
    });
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL (GET)
exports.findAll = async (req, res) => {
  try {
    const data = await prisma.ratings.findMany({
      include: {
        order: true,
        product: true,
        buyer: true,
      },
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET BY ID (GET /:id)
exports.findOne = async (req, res) => {
  try {
    const id = BigInt(req.params.id);
    const data = await prisma.ratings.findUnique({
      where: { id },
      include: {
        order: true,
        product: true,
        buyer: true,
      },
    });
    if (!data) return res.status(404).json({ message: 'Rating not found' });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE (PUT /:id)
exports.update = async (req, res) => {
  try {
    const id = BigInt(req.params.id);
    const data = await prisma.ratings.update({
      where: { id },
      data: req.body,
    });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE (DELETE /:id)
exports.remove = async (req, res) => {
  try {
    const id = BigInt(req.params.id);
    await prisma.ratings.delete({ where: { id } });
    res.json({ message: 'Rating deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};