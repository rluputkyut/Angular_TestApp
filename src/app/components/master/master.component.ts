import { Component, TransferState } from '@angular/core';
import { WarehouseComponent } from '../warehouse/warehouse.component';
import { ProductTypeComponent } from '../product-type/product-type.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-master',
  imports: [WarehouseComponent, ProductTypeComponent, CommonModule],
  templateUrl: './master.component.html',
  styleUrl: './master.component.css'
})
export class MasterComponent {
  
  currentComponent: string = "Warehouse";

  changeTab(tabName: string){
    this.currentComponent = tabName;
  }
}
