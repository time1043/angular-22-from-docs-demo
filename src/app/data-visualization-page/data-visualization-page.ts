import { Component, inject } from '@angular/core'
import { DataVisualization } from '../data-visualization/data-visualization'
import { DataService } from '../data-service'

@Component({
  imports: [DataVisualization],
  selector: 'app-data-visualization-page',
  styleUrl: './data-visualization-page.css',
  templateUrl: './data-visualization-page.html',
})
export class DataVisualizationPage {
  dataService = inject(DataService)
  dataSet = this.dataService.getData()
}
