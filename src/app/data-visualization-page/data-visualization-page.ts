import { Component, inject, resource } from '@angular/core'
import { DataService } from '../data-service'
import { DataVisualization } from '../data-visualization/data-visualization'

@Component({
  imports: [DataVisualization],
  selector: 'app-data-visualization-page',
  styleUrl: './data-visualization-page.css',
  templateUrl: './data-visualization-page.html',
})
export class DataVisualizationPage {
  dataService = inject(DataService)
  dataSet = resource({
    loader: () => this.dataService.getData(),
  })
}
