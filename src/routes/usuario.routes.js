const express = require("express");

const route = express.Router();

const { listar, cadastrar, atualizar, deletar } = require("../controllers/usuario.controller.js");

route.get("/", listar);
route.post("/", cadastrar);
route.put("/:id", atualizar);
route.delete("/:id", deletar);

module.exports = route;