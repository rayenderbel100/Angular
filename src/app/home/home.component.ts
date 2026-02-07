import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
v1="welcome arctic1"
v2='https://cdn.artphotolimited.com/images/5b9fc1ecac06024957be8806/1000x1000/scarface.jpg'

  fn1() {
    alert(this.v1);
  }
}
