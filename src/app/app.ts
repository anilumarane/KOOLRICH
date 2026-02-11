import { Component, signal } from '@angular/core';
import {RouterModule } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { Home } from '../dashboard/home/home';
import { About } from '../dashboard/about/about';
import { Contactus } from '../dashboard/contactus/contactus';
import { Navbar } from "../header/navbar/navbar";
import { Footer } from '../header/footer/footer';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
