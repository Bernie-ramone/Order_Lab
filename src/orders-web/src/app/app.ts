import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';

type Order = { id: string; product: string };

@Component({
  selector: 'app-root',
  template: `
    <h1>Find an order</h1>
    <label for="order-id">Order ID</label>
    <input id="order-id" #orderId (keyup.enter)="find(orderId.value)" />
    <button (click)="find(orderId.value)" [disabled]="loading()">Find</button>

    @if (loading()) {
      <p>Looking up the order…</p>
    }
    @if (error()) {
      <p role="alert">{{ error() }}</p>
    }
    @if (order(); as result) {
      <p>Product: {{ result.product }}</p>
    }
  `,
})
export class App {
  private readonly http = inject(HttpClient);
  readonly order = signal<Order | null>(null);
  readonly loading = signal(false);
  readonly error = signal('');

  find(rawId: string): void {
    if (this.loading()) return;

    const id = rawId.trim();

    this.order.set(null);
    this.error.set('');

    if (!id) {
      this.error.set('Enter an order ID.');
      return;
    }

    this.loading.set(true);

    this.http
      .get<Order>(`/orders/${encodeURIComponent(id)}`)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (order) => this.order.set(order),
        error: (err: HttpErrorResponse) =>
          this.error.set(err.status === 404 ? 'Order not found.' : 'Could not load the order.'),
      });
  }
}
