const pool = require("../config/database");
const bcrypt = require("bcrypt");

async function cadastrarUsuario(req, res) {

  const { nome, email, senha, tipo } = req.body;

  try {

    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const resultado = await pool.query(
      `INSERT INTO usuarios (nome, email, senha, tipo)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [nome, email, senhaCriptografada, tipo]
    );

    res.status(201).json(resultado.rows[0]);

  } catch (erro) {

    res.status(500).json({
      erro: "Erro ao cadastrar usuário"
    });

  }

}

module.exports = {
  cadastrarUsuario
};