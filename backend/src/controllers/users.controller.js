import { findAllUsers, findUserById } from "../repositories/user.repo.js";

// listar todos usuários
export async function listUsers(req, res) {
  try {
    const users = await findAllUsers();

    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao buscar usuários"
    });
  }
}

// buscar usuário por ID
export async function getUser(req, res) {
  try {
    const { id } = req.params;

    const user = await findUserById(id);

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado"
      });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao buscar usuário"
    });
  }
}