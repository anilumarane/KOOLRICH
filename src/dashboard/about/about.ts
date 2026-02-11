import { Component } from '@angular/core';
import { Footer } from '../../header/footer/footer';
import { Navbar } from '../../header/navbar/navbar';


@Component({
    
  selector: 'app-about',
  imports: [Footer,Navbar],
  
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  title = 'about us';

}
