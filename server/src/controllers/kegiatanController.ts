import { Request, Response } from "express";
import { Kegiatan } from "../models/Kegiatan";

// @desc    Get all kegiatan
// @route   GET /api/kegiatan
// @access  Public
export const getKegiatan = async (req: Request, res: Response): Promise<void> => {
  try {
    const kegiatan = await Kegiatan.find().sort({ tanggal: -1 });
    res.status(200).json(kegiatan);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single kegiatan
// @route   GET /api/kegiatan/:id
// @access  Public
export const getKegiatanById = async (req: Request, res: Response): Promise<void> => {
  try {
    const kegiatan = await Kegiatan.findById(req.params.id);
    if (!kegiatan) {
      res.status(404).json({ message: "Kegiatan tidak ditemukan" });
      return;
    }
    res.status(200).json(kegiatan);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new kegiatan
// @route   POST /api/kegiatan
// @access  Private/Admin
export const createKegiatan = async (req: Request, res: Response): Promise<void> => {
  try {
    const kegiatan = new Kegiatan(req.body);
    const created = await kegiatan.save();
    res.status(201).json(created);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update kegiatan
// @route   PUT /api/kegiatan/:id
// @access  Private/Admin
export const updateKegiatan = async (req: Request, res: Response): Promise<void> => {
  try {
    const kegiatan = await Kegiatan.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!kegiatan) {
      res.status(404).json({ message: "Kegiatan tidak ditemukan" });
      return;
    }
    res.status(200).json(kegiatan);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete kegiatan
// @route   DELETE /api/kegiatan/:id
// @access  Private/Admin
export const deleteKegiatan = async (req: Request, res: Response): Promise<void> => {
  try {
    const kegiatan = await Kegiatan.findByIdAndDelete(req.params.id);
    if (!kegiatan) {
      res.status(404).json({ message: "Kegiatan tidak ditemukan" });
      return;
    }
    res.status(200).json({ message: "Kegiatan berhasil dihapus" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
