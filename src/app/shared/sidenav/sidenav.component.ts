import { Component, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';

import { ToastrService } from 'ngx-toastr';
import { LogoutDialogComponent } from 'src/app/pages/food-restaurant/common-dialog/logout-dialog/logout-dialog.component';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.css']
})
export class SidenavComponent {
  authenticate: any;

  sidebarModules: any[] = [
    {
    route: "/grocery/dashboard",
    name: 'Dashboard',
    icon: 'assets/images/dashboard.png'
  },
    {
    route: "/grocery/product-mgmt",
    name: 'Product Management',
    icon: 'assets/images/package_management.png'
  },
  // {
  //   route: "/grocery/menu-mgmt",
  //   name: 'Menu Management',
  //   icon: 'assets/images/package_management.png'
  // },
  //   {
  //   route: "/grocery/order-mgmt",
  //   name: 'Order Management',
  //   icon: 'assets/images/package_bookings.png'
  // },
  { 
    route: "/grocery/wallet-mgmt",
    name: ' My Wallet ',
    icon: 'assets/images/payment_management.png'
  },
//   {
//     route: "/grocery/gym-package-mgmt",
//     name: 'Gym Package Management ',
//     icon: 'assets/images/package_management.png'
// },
// {
//   route: "/grocery/payment-mgmt",
//   name: 'Payment Management',
//   icon: 'assets/images/payment_management.png'
// },

  // {
  //   route: "/grocery/supplement-mgmt",
  //   name: 'Gym Package Management ',
  //   icon: 'assets/images/package_management.png'
  // },

  {
    route: "/grocery/offer-mgmt",
    name: 'Offer Management ',
    icon: 'assets/images/offer_management.png'
  },


  {
    route: "/grocery/join-as-sponsor",
    name: 'Join As Sponsor ',
    icon: 'assets/images/subscription.png'
  },


  // {
  //   route: "/grocery/support",
  //   name: 'Support',
  //   icon: 'assets/images/support.png'
  // },
  {
    route: "/grocery/support-tickets",
    name: 'Support Ticket',
    icon: 'assets/images/support.png'
  },

  {
    route: "/grocery/terms-condition",
    name: 'Terms & Conditions',
    icon: 'assets/images/terms_and_conditions.png'
  },

  {
    route: "/grocery/privacy-policy",
    name: 'Privacy Policy ',
    icon: 'assets/images/privacy_policy.png'
  },

  {
    route: "/grocery/about-us",
    name: 'About Us',
    icon: 'assets/images/about_us.png'
  },

  {
    route: "/grocery/faq",
    name: 'FAQs',
    icon: 'assets/images/faqs.png'
  },

  {
    route: "/grocery/contact-us",
    name: 'Contact Us',
    icon: 'assets/images/contact_us.png'
  },

 


  // {
  //   route: "/grocery/ratings",
  //   name: 'Ratings',
  //   icon: 'assets/images/ratings.png'
  // },


  ]

  constructor(
    public dialog: MatDialog, private api: ApiService,
    private toaster: ToastrService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {

  }

  // @Output activeModule = 

  @Output() activeModule = new EventEmitter<string>();

  
  // reloadRoute(route: string): void {
  //   this.router.navigateByUrl('/', {skipLocationChange: true}).then(() => {
  //     this.router.navigate([route]);
  //   });
  // }

  bindChildToParent(event: any, item: any) {
    this.activeModule.emit(event)
    // this.reloadRoute(item.route);
  }

  logoutDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(LogoutDialogComponent, {
      width: "400px",
      height: "auto",
      maxHeight: "100vh",
      maxWidth: "90vw",
      panelClass: "layout-dialog",
      enterAnimationDuration,
      exitAnimationDuration
    })
  }

}
