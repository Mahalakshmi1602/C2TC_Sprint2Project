import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { OrderService } from './order.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'order-module';

  orderDetails: any = null;

  // Object for updating an existing order
  orderToUpdate = {
    id: null as any,
    orderNumber: '',
    customerName: '',
    customerEmail: '',
    shippingAddress: '',
    productName: '',
    quantity: 0,
    price: 0,
    totalAmount: 0,
    paymentMethod: '',
    orderStatus: '',
    orderDate: '',
    deliveryDate: ''
  };

  constructor(private orderService: OrderService) {
    this.getOrderDetails();
  }

  // Create a new order
  register(registerForm: NgForm) {
    // Compute total amount automatically
    const formValue = registerForm.value;
    formValue.totalAmount = formValue.quantity * formValue.price;

    this.orderService.registerOrder(formValue).subscribe(
      (resp: any) => {
        console.log('Order created:', resp);
        registerForm.reset();
        this.getOrderDetails();
      },
      (err: any) => {
        console.error('Error creating order:', err);
      }
    );
  }

  // Fetch all orders
  getOrderDetails() {
    this.orderService.getOrders().subscribe(
      (resp) => {
        console.log('Fetched orders:', resp);
        this.orderDetails = resp;
      },
      (err) => {
        console.error('Error fetching orders:', err);
      }
    );
  }

  // Delete an order
  deleteOrder(order: any) {
    this.orderService.deleteOrder(order.id).subscribe(
      (resp) => {
        console.log('Order deleted:', resp);
        this.getOrderDetails();
      },
      (err) => {
        console.error('Error deleting order:', err);
      }
    );
  }

  // Edit existing order
  edit(order: any) {
    this.orderToUpdate = { ...order };
  }

  // Update an order
  updateOrder() {
    // Recalculate total if price or quantity changed
    this.orderToUpdate.totalAmount = this.orderToUpdate.quantity * this.orderToUpdate.price;

    this.orderService.updateOrder(this.orderToUpdate).subscribe(
      (resp) => {
        console.log('Order updated:', resp);
        this.getOrderDetails();
      },
      (err) => {
        console.error('Error updating order:', err);
      }
    );
  }
}
