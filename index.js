const express = require('express');//servidor web
const fs = require('fs');//manipulação de arquivos
const path = require('path');//manipulação de caminhos

const app = express();
const PORT = 3000;

app.use(express.json());
/*
CLIENTES ENDPOINTS
*/
const clientesfile = path.join(__dirname, 'clientes.json');

function lerClientes(){
    if(!fs.existsSync(clientesfile)){
        return [];
    }

    const dados = fs.readFileSync(clientesfile, 'utf8');
try {
   return JSON.parse(dados) || [];
} catch (e) {
   return [];
 }
   
}

function selvarClientes(clientes){
    fs.writeFileSync(clientesfile, JSON.stringify(clientes, null, 2)),'utf-8');
}

app.post('/clientes', (req, res) => {
    const { nome, idade, rndreco, bairro, contato } = req.body;

    if (!nome || !idade || !rndreco || !bairro || !contato) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    
    
    const clientes = lerClientes();
    
    if (clientes.find(c => c.cpf === cpf)) {
        return res.status(400).json({ error: 'Cliente já existe' });
    }
    
    const novoCliente = { cpf, nome, idade, endereco, bairro, contato };
   clientes.push(novoCliente);
    selvarClientes(clientes);
    res.status(201).json({ message: 'Cliente criado com sucesso', clientes: novoCliente

});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});