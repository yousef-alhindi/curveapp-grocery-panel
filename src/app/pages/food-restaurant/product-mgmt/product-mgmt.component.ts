import { AfterViewInit, Component, ViewChild } from "@angular/core";
import { MatPaginator } from "@angular/material/paginator";
import { MatTableDataSource } from "@angular/material/table";
import { MatDialog } from "@angular/material/dialog";

// import { DurationComponent } from "./duration/duration.component";
import { DeliveryChargesComponent } from "../supplement-mgmt/delivery-charges/delivery-charges.component";
import { DescriptionComponent } from "../gym-package-mgmt/description/description.component";


export interface PeriodicElement1 {
  s_no: number;
  package: string;
  price: string;
  gender: string;
}

const ELEMENT_DATA1: PeriodicElement1[] = [
 {s_no:1,package:'Lorem',price:'Lorem',gender:'Lorem'}
];

@Component({
  selector: 'app-product-mgmt',
  templateUrl: './product-mgmt.component.html',
  styleUrls: ['./product-mgmt.component.css']
})
export class ProductMgmtComponent {
  displayedColumns1: string[] = [
    "s_no",
    "package_name",
    "duration",
   
  ];
  dataSource1 = new MatTableDataSource<PeriodicElement1>(ELEMENT_DATA1);

  @ViewChild("MatPaginator1") MatPaginator1!: MatPaginator;

  ngAfterViewInit() {
    this.dataSource1.paginator = this.MatPaginator1;
  }
  constructor(
    public dialog: MatDialog,
   
  ) {}
  ngOnInit() {
   
  }
  descriptionView(
    enterAnimationDuration: string,
    exitAnimationDuration: string,
  ): void {
    this.dialog.open(DeliveryChargesComponent, {
      width: "700px",
      height: "auto",
      maxHeight: "100vh",
      maxWidth: "90vw",
      panelClass: "layout-dialog",
      enterAnimationDuration,
      exitAnimationDuration,
    });
  }
  // durationView(
  //   enterAnimationDuration: string,
  //   exitAnimationDuration: string,
  // ): void {
  //   this.dialog.open(DurationComponent, {
  //     width: "700px",
  //     height: "auto",
  //     maxHeight: "100vh",
  //     maxWidth: "90vw",
  //     panelClass: "layout-dialog",
  //     enterAnimationDuration,
  //     exitAnimationDuration,
  //   });
  // }
  
}

