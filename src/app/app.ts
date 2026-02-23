import { Component, signal } from '@angular/core';
import { Products } from './services/products';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  productsData: any[] = [];
  constructor(private productService: Products) { };

  ngOnInit() {
    //subscribe is used because the get method returns promise to resolve that we use subscribe.
    this.productService.getProducts().subscribe((data) => {
      console.log(data);
      console.log('products field:', data.products);
      console.log(Array.isArray(this.productsData));
      this.productsData = data.products;
      console.log("assigned length:", this.productsData.length);


    })

  }

}
