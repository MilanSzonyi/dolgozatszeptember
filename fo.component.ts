import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-fo',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './fo.component.html',
  styleUrl: './fo.component.css'
})
export class FoComponent {

  orszagok = [
    { name: 'Magyarország', capital: 'Budapest', pop: 9700000 },
    { name: 'Németország', capital: 'Berlin', pop: 83000000 },
    { name: 'Franciaország', capital: 'Párizs', pop: 67000000 },
    { name: 'Olaszország', capital: 'Róma', pop: 59000000 },
    { name: 'Spanyolország', capital: 'Madrid', pop: 47000000 }
  ];

}
