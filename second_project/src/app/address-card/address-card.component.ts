import { Component, OnInit, Input } from '@angular/core';
import { User } from './user.model';

@Component({
  selector: 'app-address-card',
  templateUrl: './address-card.component.html',
  styleUrls: ['./address-card.component.scss']
})
export class AddressCardComponent implements OnInit {
  /*@Input('name') userName: string = '';*/
    //user: any;
    /*@Input('name') userName: string = '';*/
   
    @Input('user')
    user: User = new User;
	isCollapsed: boolean = true;
  constructor() { 
	
		
}
	toggleCollapse() {
		this.isCollapsed = !this.isCollapsed;
	}

  ngOnInit(): void {
	/*this.user = {
		name: this.userName,
		title: 'Software Developer',
		address: '1234 Main st, City, State, 100010',
		phone: [
			'123-123-1234',
			'456-456-4567',
			'456-456-456217'
		]
	 };*/
	
  }

}
