import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'date',
  templateUrl: './date.component.html',
  styleUrls: ['./date.component.scss']
})
export class DateComponent implements OnInit {

  datemessage: String = '';
  someNumber: number = 10;
  constructor() { 
	setInterval( () => {
		let currentDate = new Date();
	    this.datemessage = currentDate.toDateString() + ' ' + currentDate.toLocaleTimeString();
	}, 1000);
}

  ngOnInit(): void {
  }

  addTwoNumbers(a:number, b:number) {
	return a+b;
}

}
