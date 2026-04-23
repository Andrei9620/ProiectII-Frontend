import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reteta-detalii',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reteta-detalii.component.html',
  styleUrls: ['./reteta-detalii.component.css']
})
export class RetetaDetaliiComponent {
  retetaId: string | null = null; // <- AICI e definită

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe(params => {
      this.retetaId = params.get('id'); // <-- aici citim 'id' din URL
    });
  }
}
