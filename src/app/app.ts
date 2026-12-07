import { Component, computed, signal } from '@angular/core'

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  count = signal(0)
  doubleCount = computed(() => this.count() * 2)

  increment() {
    this.count.update((count) => count + 1)
  }
}
