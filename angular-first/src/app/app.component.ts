import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserformComponent } from './userform/userform.component';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserformComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // Receive Data From userForm Child Component
  studentData: string[] = [];
  handleStudentsData(users: string[]) {
    console.log(users);
    this.studentData = users;
  }
  // Receive Data From userForm Child Component

  // services injection -----|
  productData:
    | {
        name: string;
        price: number;
        brand: string;
      }[]
    | undefined;
  constructor(private productService: ProductService) {}

  // api calling :
  productList: any;
  getProductList() {
    this.productService.getProductList().subscribe((data: any) => {
      console.log(data);
      this.productList = data.products;
    });
  }

  // srvice practice
  getProductData() {
    this.productData = this.productService.getProductData();
  }
  // services injection END -----|

  count = signal(0);
  ngOnInit() {
    this.count.set(3);
    this.count.update((prev) => prev + 1);
    console.log(this.count());
  }
}
