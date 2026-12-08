import express, { type Express, type Request, type Response } from "express";

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!!')
})


const produtos = {
    nome: 'Coxinha',
    preco: 3,
    quantidade: 10
}

app.get('/produtos', (req: Request, res: Response) => {
    res.send(produtos)
})

interface Produto {
    id: number,
    nome: string,
    preco: number,
    quantidade: number
}

let arrayProdutos: Produto[] = []

app.post('/produtos', (req: Request, res: Response) => {
    const data = req.body
    arrayProdutos.push(data)
    res.status(201).json(arrayProdutos)
})

app.get('/produtos/:id', (req: Request, res: Response) => {
    const id = req.params.id
    const produto = arrayProdutos.find((produto) => produto.id == Number(id))

    if (produto) {
        res.send(produto)
    } else {
        res.status(404).json({ message: 'Produto não encontrado' })
    }
})

app.put('/produtos/:id', (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const produto = arrayProdutos.find((produto) => produto.id == Number(id))

    if (produto) {
        const data = req.body
        produto.nome = data.nome
        produto.preco = data.preco
        produto.quantidade = data.quantidade
        res.status(200).json(produto)
    } else {
        res.status(404).json({ message: 'Produto não encontrado' })
    }
})

app.delete('/produtos/:id', (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const produto = arrayProdutos.find((produto) => produto.id == Number(id))

    if (!produto) {
        res.status(404).json({ message: 'Produto não encontrado' })
    } else {
        arrayProdutos = arrayProdutos.filter((produto) => produto.id != Number(id))
        res.status(200).json({ message: 'Produto deletado com sucesso' })
    }
})


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});

/* req e res:
      São variáveis criadas e tipadas com os tipos Request e Responde, consecutivamente, que são tipos importados dos downloads feitos no terminal, igual quando estávamos baixando o express, eles caracterizam as variáveis como uma que requisita informações do banco de dados e outra que conversa com nosso front end respondendo as requisições, ou caso não tenha, exibindo valores previamente ditos.

    OBS¹: Existem uma variável req e res em cada rota ou post dado, porém elas não entram em conflito uma com as outras, como isso acontece? Elas estão dentro de um escopo que impede que elas existam fora dele, cada uma está criada apenas aonde estão escritas, não podendo ser reconhecidas fora dele, ou seja, nunca uma poderá entrar em conflito com outra pois é como se cada uma só existisse em seu multiverso. */