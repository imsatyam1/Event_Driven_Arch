import express from "express"
import dotenv from "dotenv"
import { InventoryService } from "./inventoryService.js";
import { EmailService } from "./emailService.js";
import { OrderService } from "./orderService.js";
import { OrderController } from "./orderController.js";

dotenv.config();

const app = express()

const PORT = process.env.PORT || 3000;

//Dependency Injection

const inventoryService = new InventoryService()
const emailService = new EmailService()
const orderService = new OrderService()
const orderController = new OrderController(orderService)


//Register listener

orderService.on('order:created', (orderData) => {
    console.log('event received: order:created');
})

app.post("/order", (req, res) => {
    console.log("Order request received!")
    orderController.create(req, res)
})

app.get("/", (req, res) => {
    res.send("Event Driven Architecture API")
})

app.listen(PORT, () => {
    console.log(`Application started at ${PORT}`)
});

