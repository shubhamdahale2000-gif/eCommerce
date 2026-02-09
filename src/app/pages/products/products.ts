import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Common } from '../../services/common';
import { Product } from '../../modal';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products',
  imports: [FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products implements OnInit {

  private commonService = inject(Common);
  private toaster = inject(ToastrService);

  products = signal<Product[]>([]);
  loading = signal<boolean>(true)
  searchProduct = signal<string>('');
  selectedProduct!: Product;
  showEditModal: boolean = false;

  ngOnInit() {
    this.getProducts()
  }

  getProducts() {
    this.commonService.getProducts().subscribe({
      next: (res) => {
        this.products.set(res.products);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);

      }
    })
  }

  onSerach(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchProduct.set(value);
  }

  filteredProducts = computed(() => {
    const value = this.searchProduct().toLowerCase();
    if (!value) {
      return this.products();
    }
    return this.products().filter(p => {
      return p.title.toLowerCase().includes(value);
    })
  })


  editProduct(product: Product) {
    this.selectedProduct = { ...product };
    this.showEditModal = true;
  }

  closeModal() {
    this.showEditModal = false;
  }

  saveProduct(updated: Product) {
    this.products.update(products =>
      products.map(p => p.id === updated.id ? updated : p)
    );
    this.closeModal();
  }

  // updateProduct(product: Product) {
  //   console.log('Updated product:', this.selectedProduct);
  //   this.commonService.updateProduct(product).subscribe({
  //     next: (res) => {
  //     console.log('Updated:', res);
  //       const index = this.products().findIndex(p => p.id === res.id)
  //       if (index === -1) {
  //         this.products.update(list => {
  //           list[index] = res
  //           return [...list];
  //         })
  //       }
  //           this.showEditModal = false;
  //     },
  //     error: (err) => {
  //       this.toaster.error(err.error.message);
  //       console.error('Update failed', err);
  //   }})

  //   this.closeModal();
  // }

}
