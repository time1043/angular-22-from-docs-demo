import { Service } from '@angular/core'

@Service()
export class DataService {
  getData() {
    return [10, 20, 30, 40]
  }
}
