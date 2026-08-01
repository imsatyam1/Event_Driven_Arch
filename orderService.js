import { EventEmitter } from "node:events";

export class OrderService extends EventEmitter
{
    // constructor(emailService, inventoryService)
    // {
    //     this.emailService = emailService;
    //     this.inventoryService = inventoryService;
    // }

    createOrder(orderData)
    {
        //Call sendEmail() and updateInventory using DI

        // this.emailService.sendEmail();
        // this.inventoryService.updateInventory();

        //call sendEmail() and updateInventory() using EventEmitter

        this.emit('order:created', orderData);

        return { id: Date.now().toString(), ...orderData };
    }
}