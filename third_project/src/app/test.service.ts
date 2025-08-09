import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TestService {

  constructor() { }

  printToCosole(arg: any) {
	console.log(arg);
}
}
