const authRoutes = require("./routes/authRoutes");
const usuariosRoutes = require("./routes/usuariosRoutes");
const psicologosRoutes = require("./routes/psicologosRoutes");
const express = require("express");
const cors = require("cors");
const pool = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", usuariosRoutes);
app.use("/api", authRoutes);
app.use("/api", psicologosRoutes);

app.get("/", async (req, res) => {

  try {

    const resultado = await pool.query("SELECT NOW()");

    res.json({
      mensagem: "API do PsiApp funcionando",
      banco: resultado.rows[0]
    });

  } catch (erro) {

    res.status(500).json({
      erro: "Erro ao conectar no banco"
    });

  }

});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});