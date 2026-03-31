import { Request, Response } from "express";
import { Berita } from "../models/Berita";

// @desc    Get all berita
// @route   GET /api/berita
// @access  Public
export const getBerita = async (req: Request, res: Response): Promise<void> => {
  try {
    const berita = await Berita.find().sort({ createdAt: -1 });
    res.status(200).json(berita);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single berita by slug or ID
// @route   GET /api/berita/:idOrSlug
// @access  Public
export const getBeritaByIdOrSlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const idOrSlug = String(req.params.idOrSlug);
    let berita;
    if (idOrSlug.match(/^[0-9a-fA-F]{24}$/)) {
        berita = await Berita.findById(idOrSlug);
    } else {
        berita = await Berita.findOne({ slug: idOrSlug });
    }

    if (!berita) {
      res.status(404).json({ message: "Berita tidak ditemukan" });
      return;
    }
    res.status(200).json(berita);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new berita
// @route   POST /api/berita
// @access  Private/Admin
export const createBerita = async (req: Request, res: Response): Promise<void> => {
  try {
    const berita = new Berita(req.body);
    const created = await berita.save();
    res.status(201).json(created);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update berita
// @route   PUT /api/berita/:id
// @access  Private/Admin
export const updateBerita = async (req: Request, res: Response): Promise<void> => {
  try {
    const berita = await Berita.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!berita) {
      res.status(404).json({ message: "Berita tidak ditemukan" });
      return;
    }
    res.status(200).json(berita);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete berita
// @route   DELETE /api/berita/:id
// @access  Private/Admin
export const deleteBerita = async (req: Request, res: Response): Promise<void> => {
  try {
    const berita = await Berita.findByIdAndDelete(req.params.id);
    if (!berita) {
      res.status(404).json({ message: "Berita tidak ditemukan" });
      return;
    }
    res.status(200).json({ message: "Berita berhasil dihapus" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
