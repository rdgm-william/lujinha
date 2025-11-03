import express from "express";
import mysql from "mysql2";
import path from"path";

import { fileURLToPath } from "url";
import 'dotenv/config';

const__dirname = path.dirname(fileURLToPath(import.meta.url));
const  app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")))

const conexao =mysql.createConnection({
    process.env.DATABASE_URL
});

conexao.connect(err=>{
    if(err) throw err;
    console.log("conectado")
});

app.post("/enviar", (req, res)=>{
    const{nome, preco, quantidade} = req.body;
    const sql= "insert into produtos (nome, preco, quantidade) values(?,?)";
//=> ascn roda todo o tempo
    conexao.query(sql, [nome,preco, quantidade], (err)=>{
        if(err) throw err;
        res.json ({mensagem:`produto ${nome} preço ${preco} ${quantidade}`});
    });
});
app.set("/ deletar", (req, res)=>{
    conexao.query("delete from produtos where nome(?)")
    if(err) throw err;
        res.json ({mensagem:`produto ${nome} deletado`});
});
app.get("/listar",(req, res)=>{
    conexao.query("select * from produtos", (err, resultado)=>{
          if(err) throw err;
          res.json(resultado);
    });
});
app.listen(300,()=> console.log("servidor rodando em http:/localhost:3000"))
