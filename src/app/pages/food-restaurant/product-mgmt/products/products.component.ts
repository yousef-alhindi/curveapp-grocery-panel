import { AfterViewInit, Component, ViewChild } from "@angular/core";
import { MatPaginator } from "@angular/material/paginator";
import { MatTableDataSource } from "@angular/material/table";
import { MatDialog } from "@angular/material/dialog";
import { DescriptionComponent } from "./description/description.component";
import { ViewDialogComponent } from "../../common-dialog/view-dialog/view-dialog.component";
import { ImageComponent } from "./image/image.component";
import { ItemDetailsComponent } from "./item-details/item-details.component";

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
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  displayedColumns1: string[] = [
    "s_no",
    "package_name",
    "duration",
    "quality",
    "products",
    "brand",
    "image",
    "description",
    "action",
   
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
    this.dialog.open(DescriptionComponent, {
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
  viewDialog(
    enterAnimationDuration: string,
    exitAnimationDuration: string,
    msg: string
  ): void {
    this.dialog.open(ViewDialogComponent, {
      width: "600px",
      height: "auto",
      maxHeight: "100vh",
      maxWidth: "90vw",
      panelClass: "layout-dialog",
      enterAnimationDuration,
      exitAnimationDuration,
      data: { description: msg },
    });
  }
  image(
    enterAnimationDuration: string,
    exitAnimationDuration: string,
    msg: string
  ): void {
    this.dialog.open(ImageComponent, {
      width: "718px",
      height: "358px",
      maxHeight: "100vh",
      maxWidth: "90vw",
      panelClass: "layout-dialog",
      enterAnimationDuration,
      exitAnimationDuration,
      data: { description: msg },
    });
  }
  itemdetails(
    enterAnimationDuration: string,
    exitAnimationDuration: string,
    msg: string
  ): void {
    this.dialog.open(ItemDetailsComponent, {
      width: "718px",
      height: "358px",
      maxHeight: "100vh",
      maxWidth: "90vw",
      panelClass: "layout-dialog",
      enterAnimationDuration,
      exitAnimationDuration,
      data: { description: msg },
    });
  }
}
