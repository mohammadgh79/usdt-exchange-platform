
import type { Request, Response } from "express";
import { Wallet } from "../models/wallet.model.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import type { AuthRequest } from "../middlewares/auth.middlewares.js";

const generateToken = (
  userId: string,
  role: "user" | "admin",
  permissions: string[],
) => {
  const secret = process.env.JWT_SECRET as string;

  return jwt.sign(
    { id: userId, role, permissions },
    secret,
    { expiresIn: "7d" },
  );
};

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "این ایمیل قبلاً ثبت‌نام شده",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: "user",
      permissions: [],
    });

    await Wallet.create({
      userId: user.id,
      amountToman: 0,
      amountUSDT: 0,
      transactions: [],
    });

    const token = generateToken(
      user.id,
      user.role,
      user.permissions,
    );

    res.status(201).json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    res.status(400).json({
      message: "خطا در ثبت‌نام",
      error,
    });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "ایمیل یا رمز عبور اشتباه است",
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "ایمیل یا رمز عبور اشتباه است",
      });
    }

    const token = generateToken(
      user.id,
      user.role,
      user.permissions ?? [],
    );

    res.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: "خطا در ورود",
      error,
    });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user?.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "کاربر پیدا نشد",
      });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: "خطا در دریافت پروفایل",
      error,
    });
  }
};
