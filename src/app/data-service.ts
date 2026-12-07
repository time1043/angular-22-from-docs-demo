import { Service } from '@angular/core'

@Service()
export class DataService {
  async getData() {
    await new Promise((resolve) => setTimeout(resolve, 3000))
    console.log('DataService getData')
    return [10, 20, 30, 40]
  }
}
