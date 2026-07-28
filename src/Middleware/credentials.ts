import whiteList from '../config/whiteList.ts';
import type {Request, Response, NextFunction} from 'express';

const credentials = (req: Request, res: Response, next: NextFunction) => {
      const origin = req.headers.origin;
    if (origin && whiteList.includes(origin)) {
      res.header('Access-Control-Allow-Credentials', 'true');
    }
    next();
}

export default credentials;