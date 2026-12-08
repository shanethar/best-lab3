import express, {Request, Response , NextFunction} from 'express';
import path from 'path';
import { requestLogger } from './middleware/logger.middleware';

const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = path.join(process.cwd(), 'public');

//1 Static File {Root  & /static virtual prefix}
//app.use(express.static(publicDir));
//app.use('/static',express.static(publicDir));

//2 Global Middleware
app.use(requestLogger);

app.get('/',(req: Request, res: Response) => {
    res.send('Welcome to my API');
});

app.listen(PORT, () => {
    console.log('Server running at http://localhost:' + PORT);
});