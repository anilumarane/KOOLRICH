import { Component } from '@angular/core';
import { Footer } from '../../header/footer/footer';
import { Navbar } from '../../header/navbar/navbar';


@Component({
  selector: 'app-home',
  imports: [Footer, Navbar],
  templateUrl: './home.html',
  styleUrl: './home.css',
  
})
export class Home {
 phoneNumber = '9019094199'; // Replace with the actual number
  message = 'I have a question about your service.';
  whatsAppLink: string;
    constructor() {
    this.whatsAppLink = `https://wa.me{this.phoneNumber}?text=${encodeURIComponent(this.message)}`;
  }
}
