import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { DataVisualizationPage } from './data-visualization-page/data-visualization-page'

@Component({
  imports: [RouterOutlet, DataVisualizationPage],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
