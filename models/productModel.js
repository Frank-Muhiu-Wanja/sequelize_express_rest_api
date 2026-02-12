// tells Sequelize exactly how the products table should look inside your MySQL database.
// "product": This is the name of the model. By default, Sequelize is "smart" (or annoying, depending on your view) and will automatically turn this into a plural table name, products, in MySQL.
module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define("product", {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.INTEGER,
    },
    description: {
      type: DataTypes.TEXT,
    },
    published: {
      type: DataTypes.BOOLEAN,
    },
  });

  return Product;
};
