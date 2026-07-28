import {format} from 'date-fns';
import {v4 as uuid} from 'uuid';

import fs from 'fs';
import fsPromises from 'fs/promises';
import path from 'path';
import type {Request, Response, NextFunction} from 'express';


const logEvents = async (message: string, logFileName: string) => {
  const dateTime = `${format(new Date(), 'yyyy-MM-dd\tHH:mm:ss')}`;
  const logItem = `${dateTime}\t${uuid()}\t${message}\n`;
  console.log(logItem);

  try {
    if (!fs.existsSync(path.join(__dirname, '..', 'logs'))) {
      await fsPromises.mkdir(path.join(__dirname, '..', 'logs'));
    }
    await fsPromises.appendFile(
      path.join(__dirname, '..', 'logs', logFileName),
      logItem
    );
  } catch (err) {
    console.error(err);
  }
}

export const logger = (req: Request, res: Response, next: NextFunction) => {
  // logEvents(`${req.method}\t${req.headers.origin}\t${req.url}`, 'reqLog.log');
  console.log(`${req.method} ${req.path}`);
  next();
}

