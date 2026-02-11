import { Component } from '@angular/core';
import { Footer } from '../../header/footer/footer';
import { Navbar } from '../../header/navbar/navbar';

@Component({
  selector: 'app-contactus',
  imports: [Footer,Navbar],
  templateUrl: './contactus.html',
  styleUrl: './contactus.css',
})
export class Contactus {

}
