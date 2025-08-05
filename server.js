const express = require("express"),
  server = express(),
  fs = require("fs"),
  orderData = require("./orders");

server.set("port", process.env.PORT || 3000);

server.get("/", (request, response) => {
  response.send("Welcome to our simple online order managing web app!");
});

//Add the /orders code here!
server.get("/orders", (req, res, next) => {
  res.json(orderData);
});

//Add the /neworder code here!
server.post("/neworder", express.json(), (req, res, next) => {
  const newOrder = req.body;
  orderData.orders.push(newOrder);
  fs.writeFileSync("./orders.json", JSON.stringify(orderData, null, 2));
  res.status(201).json({
    order: [newOrder],
  });
});

//Add the /update/:id code here!
server.put("/update/:id", express.json(), (req, res, next) => {
  const orderId = req.params.id;
  const updatedOrder = req.body;

  const orderIndex = orderData.orders.findIndex(
    (order) => order.id === orderId
  );

  if (orderIndex > -1) {
    orderData.orders[orderIndex] = updatedOrder;
    fs.writeFileSync("./orders.json", JSON.stringify(orderData, null, 2));
    res.status(200).json({
      order: [updatedOrder],
    });
  }
});

//Add the /delete/:id code here!
server.delete("/delete/:id", (req, res, next) => {
  const orderId = req.params.id;
  const orderIndex = orderData.orders.findIndex(
    (order) => order.id === orderId
  );

  if (orderIndex > -1) {
    orderData.orders.splice(orderIndex, 1);
    fs.writeFileSync("./orders.json", JSON.stringify(orderData, null, 2));
    res.status(204).json({
      orders: [],
    });
  }
});

server.listen(3000, () => {
  console.log("Express server started at port 3000");
});
