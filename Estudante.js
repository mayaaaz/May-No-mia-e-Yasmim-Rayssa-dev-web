const { DataTypes } = require("sequelize");
const sequelize = require("../config/bd");

const Estudante = sequelize.define("Estudante", {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  idade: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

sequelize.sync();

module.exports = Estudante;
