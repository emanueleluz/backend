import { createTask, getTasks } from "../repositories/task.repo.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

router.post("/", authMiddleware, create);
router.get("/", authMiddleware, list);

// criar tarefa
export async function create(req, res) {
  try {
    const { title } = req.body;

    await createTask(title);

    res.json({
      message: "Tarefa criada com sucesso"
    });
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar tarefa" });
  }
}

// listar tarefas
export async function list(req, res) {
  try {
    const tasks = await getTasks();

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar tarefas" });
  }
}