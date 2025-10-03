const express = require("express");
const app = express();
const port = 3000;
// ESSA LINHA É MUITO IMPORTANTE!
// Ela "ensina" o Express a ler e interpretar o formato JSON no corpo das requisições.
app.use(express.json());

// Coloque isso no topo do seu arquivo, depois das importações.



const tarefas = [
    { id: 1, descricao: 'Estudar Node.js', concluida: true },
    { id: 2, descricao: 'Criar meu primeiro servidor', concluida: true },
    { id: 3, descricao: "Estudar", concluida: false },
    { id: 4, descricao: "Lavar louça", concluida: false }
];

let proximoId = tarefas[tarefas.length - 1].id;
app.get("/tarefas", (req, res) => {
    res.json(tarefas);
});


app.get("/tarefas/:id", (req, res) => {
    const id = Number(req.params.id);
    const tarefa = tarefas.find(tarefa => tarefa.id === id);

    if (!tarefa) {
        return res.status(404).json({ mensagem: "Tarefa não encontrada!" });
    }

    res.json(tarefa);
});


app.post("/tarefas", (req, res) => {
    const novaTarefa = {
        id: ++proximoId,
        descricao: req.body.descricao,
        concluida: false
    };

    tarefas.push(novaTarefa);

    res.status(201).json({ mensagem: "Tarefa adicionada!", novaTarefa });
});

app.put("/tarefas/:id", (req, res) => {
    const id = Number(req.params.id);
    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) {
        return res.status(404).json({ mensagem: "Tarefa não encontrada!" });
    }

    tarefa.descricao = req.body.descricao ?? tarefa.descricao;
    tarefa.concluida = req.body.concluida ?? tarefa.concluida;

    res.json({ mensagem: "Tarefa atualizada com sucesso!", tarefa });
});


app.delete("/tarefas/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = tarefas.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ mensagem: "Tarefa não encontrada!" });
    }

    tarefas.splice(index, 1);
    res.json({ mensagem: "Tarefa removida com sucesso!" });
});

app.patch("/tarefas/:id/concluida", (req, res) => {
    const id = Number(req.params.id);
    const tarefa = tarefas.find(t => t.id === id);

    if (!tarefa) {
        return res.status(404).json({ mensagem: "Tarefa não encontrada!" });
    }

    tarefa.concluida = req.body.concluida;
    res.json({ mensagem: "Status da tarefa atualizado!", tarefa });
});

// Seus endpoints (rotas) virão aqui...
// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});



























