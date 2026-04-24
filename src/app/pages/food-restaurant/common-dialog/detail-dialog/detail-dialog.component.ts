import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-detail-dialog',
  templateUrl: './detail-dialog.component.html',
  styleUrls: ['./detail-dialog.component.css']
})
export class DetailDialogComponent {

  restroData:any
  items:any 
  customizeArray:any[]=[]
  viewInstruction: boolean = false;
constructor(  public dialogRef: MatDialogRef<DetailDialogComponent>,
  @Inject(MAT_DIALOG_DATA) public data: any){
    this.restroData = data?.restaurentCartId
  }
  ngOnInit(){
    this.items = this.restroData['items']
    // this.customizeArray = this.items.filter((item:any)=> item.customize)
    this.customizeArray = this.items
    .map((item: any) => item.isCustomize ? item.customize : [])  // Extract customize arrays or empty
    .filter((customizeArray: any) => customizeArray.length > 0)  // Filter out empty arrays
    .flat();
    console.log(this.customizeArray)
}
    

}
