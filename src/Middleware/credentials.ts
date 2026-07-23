import whiteList from '../config/whiteList.ts';

const credentials = (req: any, res: any, next: any) => {
  const origin = req.headers.origin;
  if (whiteList.includes(origin)) {
    res.header('Access-Control-Allow-Credentials', 'true');
  }
  next();
}

export default credentials;