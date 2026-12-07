import { Component, input } from '@angular/core'

@Component({
  imports: [],
  selector: 'app-data-visualization',
  styleUrl: './data-visualization.css',
  templateUrl: './data-visualization.html',
})
export class DataVisualization {
  data = input.required<number[]>()
}
