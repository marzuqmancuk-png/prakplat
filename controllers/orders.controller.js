const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

// CREATE (POST)
exports.create = async (req, res) => {
  try {
    const data = await prisma.orders.create({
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
    const data = await prisma.orders.findMany({
      include: {
        user: true,
        buyer: true,
        details: true,
        ratings: true,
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
    const data = await prisma.orders.findUnique({
      where: { id },
      include: {
        user: true,
        buyer: true,
        details: true,
        ratings: true,
      },
    });
    if (!data) return res.status(404).json({ message: 'Order not found' });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE (PUT /:id)
exports.update = async (req, res) => {
  try {
    const id = BigInt(req.params.id);
    const data = await prisma.orders.update({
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
    await prisma.orders.delete({ where: { id } });
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};