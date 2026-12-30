import { Request, Response, NextFunction } from 'express';
import Jwt, { JwtPayload } from 'jsonwebtoken';
import User, { IUser } from '../model/User.js';

export interface AuthenticatedRequest extends Request {
    user?: IUser   | null;
}

export const isAuth = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
        res.status(401).json({ message: 'Please login - bearer token required' });
        return;
    }

    const token = authHeader.slice('Bearer '.length).trim();
    if (!token) {
        res.status(401).json({ message: 'Please login - token missing' });
        return;
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
        res.status(500).json({ message: 'Authentication is not configured' });
        return;
    }

    let decoded: JwtPayload;
    try {
        const verified = Jwt.verify(token, secret);
        if (typeof verified === 'string') {
            res.status(401).json({ message: 'Invalid token' });
            return;
        }
        decoded = verified;
    } catch {
        res.status(401).json({ message: 'Invalid or expired token' });
        return;
    }

    // New tokens store the user id in `sub`. The fallback supports existing
    // tokens created by the earlier `{ user }` format.
    const userId = decoded.sub ?? decoded.user?._id;
    if (typeof userId !== 'string' || !userId) {
        res.status(401).json({ message: 'Invalid token: user id missing' });
        return;
    }

    try {
        const user = await User.findById(userId);
        if (!user) {
            res.status(401).json({ message: 'User for this token no longer exists' });
            return;
        }
        req.user = user;
        next();
    } catch {
        res.status(500).json({ message: 'Could not load authenticated user' });
    }
};
