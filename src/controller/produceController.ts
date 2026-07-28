import Produce from '../data/Produce.ts';
import type {Request, Response} from 'express';

const getAllProduce = async (req: Request, res: Response) => {
  try {
    const produce = await Produce.find();
    res.json(produce);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching produce' });
  }
};

const addProduce = async (req: Request, res: Response) => {
  if (!req?.body?.name) {
    return res.status(400).json({ 'message': 'Name is required.' });
  }

  const duplicate = await Produce.findOne({ name: req.body.name.toLowerCase() }).exec();
  if (duplicate) {
    return res.status(409).json({ 'message': `${req.body.name} already exists`}); // Conflict
  }

  try {
    const result = await Produce.create({
      name: req.body.name.toLowerCase(),
      stock: req?.body?.stock? req.body.stock : 0,
      price: req?.body?.price? req.body.price : 0
    })

    res.status(201).json(result);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Error adding produce' });
  }
}

const updateProduce = async (req: Request, res: Response) => {
  if (!req?.body?.id) {
    return res.status(400).json({ 'message': 'ID parameter is required.' });
  }
  const item = await Produce.findById(req.body.id).exec();

  if (!item) {
    return res.status(400).json({ "message": `No item matches ID ${req.body.id}.` });
  }
  if (req.body?.name) item.name = req.body.name;
  if (req.body?.stock) item.stock = req.body.stock;
  if (req.body?.price) item.price = req.body.price;
  const result = await item.save();
  res.json(result);
}

const deleteProduce = async (req: Request, res: Response) => {
  if (!req?.body?.name) return res.status(400).json({ 'message': 'Name parameter is required.' });
  const item = await Produce.findOne({ name: req.body.name.toLowerCase() }).exec();
  if(!item) {
    return res.status(204).json({ "message": `No item matches name ${req.body.name}.` });
  }
  const result = await item.deleteOne({ name: req.body.name.toLowerCase() });
  res.json(result);
}

export { getAllProduce, addProduce, updateProduce, deleteProduce };