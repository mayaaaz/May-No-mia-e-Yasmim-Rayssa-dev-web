const express = require("express");
const methodOverride = require("method-override");
const sequelize = require("./config/bd");
const Estudante = require("./models/Estudante");
const app = express();

app.engine(
  "hbs",
  require("express-handlebars").engine({
    extname: "hbs",
    defaultLayout: false,
  }),
);
app.set("view engine", "hbs");
app.set("views", "./views");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
// Rotas
app.get("/", (req, res) => res.redirect("/estudantes"));
//lista do pessoal
app.get("/estudantes", async (req, res) => {
  const estudantes = await Estudante.findAll({ raw: true });
  res.render("listarEstudantes", { estudantes });
});
//cadastrar
app.get("/estudantes/create", (req, res) => res.render("cadastrarEstudante"));
//tabelinha
app.post("/estudantes", async (req, res) => {
  await Estudante.create(req.body);
  res.redirect("/estudantes");
});

//editar
app.get("/estudantes/:id/edit", async (req, res) => {
  const estudante = await Estudante.findByPk(req.params.id, { raw: true });
  res.render("editarEstudante", { estudante });
});

app.put("/estudantes/:id", async (req, res) => {
  await Estudante.update(req.body, { where: ({ id } = req.params) });
  res.redirect("/estudantes");
});
//deletar
app.delete("/estudantes/:id", async (req, res) => {
  await Estudante.destroy({ where: { id: req.params.id } });
  res.redirect("/estudantes");
});

app.listen(3000, () => {
  console.log("Server rodando na porta 3000");
});
