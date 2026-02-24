import { Request, Response, NextFunction } from "express";

export const authorizeRoles = (...roles: string[]) => {
  return (req: any, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "User not authorized for this route" });
    }
    next();
  };
};

export const getMe = async (req: any, res: Response) => {
  try {
    const user = req.user;
    res.status(200).json({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};