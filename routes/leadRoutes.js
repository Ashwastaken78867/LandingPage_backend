import express from "express";
import Lead from "../models/Lead.js";
import { verifyGoogleToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/lead", verifyGoogleToken, async (req, res) => {
  try {
    const { name, phone } = req.body;
    const { email, sub } = req.user;

    if (!name || !phone) {
      return res.status(400).json({ message: "Name and phone required" });
    }

    const existingLead = await Lead.findOne({ googleId: sub });
    if (existingLead) {
      return res.json({ success: true, lead: existingLead });
    }

    const lead = await Lead.create({
      name,
      phone,
      email,
      googleId: sub,
    });

    res.json({ success: true, lead });
  } catch (err) {
    console.error("Lead route error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
