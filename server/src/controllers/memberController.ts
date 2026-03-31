import { Request, Response } from "express";
import { Member } from "../models/Member";

// @desc    Register new member
// @route   POST /api/members
// @access  Public (Anggota)
export const registerMember = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, namaLengkap } = req.body;

    const memberExists = await Member.findOne({ email });
    if (memberExists) {
      res.status(400).json({ message: "Email sudah terdaftar" });
      return;
    }

    const member = new Member(req.body);
    const createdMember = await member.save();
    
    res.status(201).json(createdMember);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all members
// @route   GET /api/members
// @access  Private/Admin
export const getMembers = async (req: Request, res: Response): Promise<void> => {
  try {
    const members = await Member.find().sort({ tanggalDaftar: -1 });
    res.status(200).json(members);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get member by ID or Clerk ID
// @route   GET /api/members/:id
// @access  Private
export const getMemberById = async (req: Request, res: Response): Promise<void> => {
  try {
    const member = await Member.findById(req.params.id) || await Member.findOne({ clerkUserId: req.params.id });
    if (!member) {
      res.status(404).json({ message: "Anggota tidak ditemukan" });
      return;
    }
    res.status(200).json(member);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve / Reject member
// @route   PUT /api/members/:id/status
// @access  Private/Admin
export const updateMemberStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, role } = req.body; 
    const member = await Member.findByIdAndUpdate(
      req.params.id, 
      { status, role }, 
      { new: true }
    );
    if (!member) {
      res.status(404).json({ message: "Anggota tidak ditemukan" });
      return;
    }
    res.status(200).json(member);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
