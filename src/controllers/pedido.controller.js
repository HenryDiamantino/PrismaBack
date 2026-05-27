const prisma = require("../data/prisma.js");

const listar = async (req, res) => {
    try {

        const listarPedido = await prisma.pedido.findMany();

        res.status(200).json(listarPedido);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            msg: "Erro ao listar pedidos"
        });

    }
}

const cadastrar = async (req, res) => {
    try {

        const data = req.body;

        const item = await prisma.pedido.create({
            data: data
        });

        res.status(201).json({
            msg: "Pedido criado com sucesso",
            item
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            msg: "Erro ao cadastrar pedido"
        });

    }
}

const atualizar = async (req, res) => {
    try {

        const id = Number(req.params.id);
        const data = req.body;

        const atualizarPedido = await prisma.pedido.update({
            where: {
                id: id
            },
            data: data
        });

        res.status(200).json({
            msg: "Pedido atualizado com sucesso",
            atualizarPedido
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            msg: "Erro ao atualizar pedido"
        });

    }
}

const deletar = async (req, res) => {
    try {

        const id = Number(req.params.id);

        await prisma.pedido.delete({
            where: {
                id: id
            }
        });

        res.status(200).json({
            msg: "Pedido deletado com sucesso"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            msg: "Erro ao deletar pedido"
        });

    }
}

module.exports = {
    listar,
    cadastrar,
    atualizar,
    deletar
}