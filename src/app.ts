import express, { type Express, type Request, type Response } from "express";
import produtoRouter from './routers/produto.routes.js'

const app: Express = express();

app.use(express.json()) // Consigo ter retorno JSON

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!!')
})

app.use('/produtos', produtoRouter)

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
