import { Component } from '@angular/core';
import { User } from './address-card/user.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
	user : User;
	inputText:string = "Initial value";
  constructor() {
	this.user = new User();
	this.user.name='Foo Bar';
	this.user.designation='Software Engineer';
	this.user.address='Burdwan, Barabilur, West Bengal';
	this.user.phone=[
		'123-321-332',
		'2233-3322-23'
	];
	
}
}
