import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  template: `
    <h2>Products</h2>
    <ul>
      <li>Producto A</li>
      <li>Producto B</li>
      <li>Producto C</li>
    </ul>
  `,
})
export class Products {}

