const prisma = require("../data/prisma.js");

const listar = async (req, res) => {
    try {

        const lista = await prisma.usuario.findMany();

        res.status(200).json(lista);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            msg: "Erro ao listar usuários"
        });

    }
}

const cadastrar = async (req, res) => {
    try {

        const data = req.body;

        const item = await prisma.usuario.create({
            data: data
        });

        res.status(201).json({
            msg: "Usuário criado com sucesso",
            item
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            msg: "Erro ao cadastrar usuário"
        });

    }
}

const atualizar = async (req, res) => {
    try {

        const id = Number(req.params.id);
        const data = req.body;

        const usuario = await prisma.usuario.update({
            where: {
                id: id
            },
            data: data
        });

        res.status(200).json({
            msg: "Usuário atualizado com sucesso",
            usuario
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            msg: "Erro ao atualizar usuário"
        });

    }
}

const deletar = async (req, res) => {
    try {

        const id = Number(req.params.id);

        await prisma.usuario.delete({
            where: {
                id: id
            }
        });

        res.status(200).json({
            msg: "Usuário deletado com sucesso"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            msg: "Erro ao deletar usuário"
        });

    }
}

module.exports = {
    listar,
    cadastrar,
    atualizar,
    deletar
};