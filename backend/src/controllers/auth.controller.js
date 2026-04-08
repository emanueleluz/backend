import { generateToken } from "../utils/token.js";

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await findUserByEmail(email);

  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Erro no login" });
  }

  const token = generateToken(user);

  res.json({
    message: "Login sucesso",
    token
  });
}