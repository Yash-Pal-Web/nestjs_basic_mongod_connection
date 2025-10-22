import { Injectable } from '@nestjs/common';

@Injectable()
export class CategoryService {
  getCatogery(){
    return ['Mobile','Laptop', 'Tablet']
  }
}
