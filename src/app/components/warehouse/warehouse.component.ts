import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IWarehouse } from '../../model/interface/warehouse';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-warehouse',
  imports: [FormsModule,CommonModule],
  templateUrl: './warehouse.component.html',
  styleUrl: './warehouse.component.css'
})

export class WarehouseComponent implements OnInit {

  warehouseList: IWarehouse[] = [];
  http = inject(HttpClient);

  ngOnInit(): void {
    this.getAllWarehouse();
  }

  getAllWarehouse(){
    this.http.get('http://localhost:5033/api/Warehouse').subscribe((res:any)=> {
        this.warehouseList = res;
    })
  }

  // name: string= "Singapore";
  // currencyCode: string ="SGD";
  // createdDate: Date = new Date();
  // isActive: boolean = true;
  // inputType: string= "button";
  // selectedText: string = '';

  // showWelcomeAlert () {
  //   alert("Welcome to the tutorial!")
  // }

  // showMessage(message: string)
  // {
  //   alert(message)
  // }
}
