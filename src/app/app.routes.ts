import { Routes } from '@angular/router';

import { DesprenoiComponent } from './desprenoi/desprenoi.component'; // Import corect!
import { HomeComponent } from './home/home.component';
import { ReteteComponent}  from './retete/retete.component';
import { RetetaDetaliiComponent } from './reteta-detalii/reteta-detalii.component';
import { ContactComponent } from './contact/contact.component';
import { TermeniComponent } from './termeni/termeni.component';
import { ConfidentialitateComponent } from './confidentialitate/confidentialitate.component';
import { LoginComponent } from './login/login.component';
import { WishlistComponent } from './wishlist/wishlist.component';
/* import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from './auth.guard'; */

export const routes: Routes = [

  { path: '', component: HomeComponent },
  { path: 'desprenoi', component: DesprenoiComponent },
  { path: 'retete', component: ReteteComponent },
  { path: 'reteta/:id', component: RetetaDetaliiComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'termeni', component: TermeniComponent },
  { path: 'confidentialitate', component: ConfidentialitateComponent },
  { path: 'login', component: LoginComponent },
  {path: 'wishlist', component: WishlistComponent},  
 // { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
];
