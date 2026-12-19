import { Component, input } from '@angular/core';
import { Daum } from '../../interfaces/diplomas-data';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-diploma-card',
  styleUrl: './diploma-card.css',
  templateUrl: './diploma-card.html',
})
export class DiplomaCard {
  item = input.required<Daum>()

}
