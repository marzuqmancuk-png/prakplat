const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

// CREATE (POST)
exports.create = async (req, res) => {
  try {
    const data = await prisma.vouchers.create({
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
    const data = await prisma.vouchers.findMany();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET BY ID (GET /:id)
exports.findOne = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const data = await prisma.vouchers.findUnique({
      where: { id },
    });
    if (!data) return res.status(404).json({ message: 'Voucher not found' });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE (PUT /:id)
exports.update = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const data = await prisma.vouchers.update({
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
    const id = parseInt(req.params.id);
    await prisma.vouchers.delete({ where: { id } });
    res.json({ message: 'Voucher deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
