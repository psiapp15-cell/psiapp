const pool = require("../config/database");

async function cadastrarPsicologo(req, res) {

  const { usuario_id, crp, bio, valor_consulta } = req.body;

  try {

    const resultado = await pool.query(
      `INSERT INTO psicologos (usuario_id, crp, bio, valor_consulta)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [usuario_id, crp, bio, valor_consulta]
    );

    res.status(201).json(resultado.rows[0]);

  } catch (erro) {

    res.status(500).json({
      erro: "Erro ao cadastrar psicólogo"
    });

  }

}

async function listarPsicologos(req, res) {

  try {

    const resultado = await pool.query(
      `SELECT 
        psicologos.id,
        usuarios.nome,
        usuarios.email,
        psicologos.crp,
        psicologos.bio,
        psicologos.valor_consulta
      FROM psicologos
      JOIN usuarios
      ON psicologos.usuario_id = usuarios.id`
    );

    res.json(resultado.rows);

  } catch (erro) {

    res.status(500).json({
      erro: "Erro ao listar psicólogos"
    });

  }

}

async function buscarPorEspecialidade(req, res) {

  const { especialidade } = req.query;

  try {

    const resultado = await pool.query(
      `SELECT 
        psicologos.id,
        usuarios.nome,
        usuarios.email,
        psicologos.crp,
        psicologos.bio,
        psicologos.valor_consulta,
        especialidades.nome AS especialidade
      FROM psicologos

      JOIN usuarios 
      ON psicologos.usuario_id = usuarios.id

      JOIN psicologo_especialidades
      ON psicologos.id = psicologo_especialidades.psicologo_id

      JOIN especialidades
      ON especialidades.id = psicologo_especialidades.especialidade_id

      WHERE especialidades.nome ILIKE $1`,
      [`%${especialidade}%`]
    );

    res.json(resultado.rows);

  } catch (erro) {

    res.status(500).json({
      erro: "Erro ao buscar psicólogos"
    });

  }

}

module.exports = {
  cadastrarPsicologo,
  listarPsicologos,
  buscarPorEspecialidade
};