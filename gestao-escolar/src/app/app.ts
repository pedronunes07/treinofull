import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [RouterModule, MatToolbarModule]
})
export class App {
  constructor(private router: Router) { }
  irParaLista(): void { this.router.navigate(['/']); }
  irParaNovo(): void { this.router.navigate(['/novo']); }
}