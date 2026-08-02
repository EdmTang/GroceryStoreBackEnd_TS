import whiteList from '../config/whiteList.ts';
import type { RequestHandler } from 'express';

const credentials: RequestHandler = (req, res, next) => {
      const origin = req.headers.origin;
    if (origin && whiteList.includes(origin)) {
      res.header('Access-Control-Allow-Credentials', 'true');
    }
    next();
}

export default credentials;