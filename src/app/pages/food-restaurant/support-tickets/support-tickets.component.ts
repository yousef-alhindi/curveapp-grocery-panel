import { AfterViewInit, Component, ViewChild } from "@angular/core";
import { MatPaginator } from "@angular/material/paginator";
import { MatTableDataSource } from "@angular/material/table";
import { DescriptonComponent } from "./descripton/descripton.component";
import { MatDialog } from "@angular/material/dialog";




export interface PeriodicElement1 {
  s_no: number;
  ticket_id: string;
  subject: string;
  submision_date:string;
  status:string;
}

const ELEMENT_DATA1: PeriodicElement1[] = [
 {s_no:1,ticket_id:'Lorem',subject:'Lorem',submision_date:'Lorem',status:'Lorem'}
];


@Component({
  selector: 'app-support-tickets',
  templateUrl: './support-tickets.component.html',
  styleUrls: ['./support-tickets.component.css']
})
export class SupportTicketsComponent {
  displayedColumns1: string[] = [
    "s_no",
    "ticket_id",
    "subject",
    "description",
    "submision_date",
    "status",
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
    this.dialog.open(DescriptonComponent, {
      width: "600px",
      height: "auto",
      maxHeight: "100vh",
      maxWidth: "90vw",
      panelClass: "layout-dialog",
      enterAnimationDuration,
      exitAnimationDuration,
    });
  }

}
