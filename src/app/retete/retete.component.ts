import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-retete',
  standalone: true,
  templateUrl: './retete.component.html',
  styleUrls: ['./retete.component.css'],
  imports: [CommonModule, RouterModule]
})
export class ReteteComponent {
  retete = [
    {
      id: 1,
      titlu: 'Salată proaspătă',
      descriere: 'Delicioasă și fresh',
      imagine: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      titlu: 'Paste Carbonara',
      descriere: 'Paste italiene autentice',
      imagine: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      titlu: 'Pancakes cu sirop de arțar',
      descriere: 'Perfecte pentru mic dejun',
      imagine: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      titlu: 'Pizza Margherita',
      descriere: 'Pizza italiană clasică cu sos de roșii și mozzarella',
      imagine: 'https://www.grandecheese.com/wp-content/uploads/2021/01/Margherita-Pizza-deck-oven.jpg.webp'
    },
    {
      id: 5,
      titlu: 'Burger suculent',
      descriere: 'Burger de vită cu cheddar și bacon crocant',
      imagine: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 6,
      titlu: 'Tacos mexicani',
      descriere: 'Tacos umpluți cu carne de vită și legume proaspete',
      imagine: 'https://blog.amigofoods.com/wp-content/uploads/2020/12/tacos-authentic-mexican-food.jpg'
    },
    {
      id: 7,
      titlu: 'Supă cremă de dovleac',
      descriere: 'O supă catifelată perfectă pentru toamnă',
      imagine: 'https://cdn.hellotaste.ro/wp-content/uploads/2022/09/supa-crema-de-dovleac-in-farfurie.jpg'
    },
    {
      id: 8,
      titlu: 'Frigărui de pui',
      descriere: 'Frigărui marinate la grătar, perfecte pentru vară',
      imagine: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 9,
      titlu: 'Tort cu fructe',
      descriere: 'Tort răcoritor cu fructe de pădure',
      imagine: 'https://jamilacuisine.ro/wp-content/uploads/2021/03/Cheesecake-cu-fructe-de-padure.jpg'
    },
  {
    id : 10,
    titlu : 'Pizza Quatro Formaggi',
    descriere : 'O combinație delicioasă de patru tipuri de brânză',
    imagine : 'https://properpizza.ro/rmvalcea/wp-content/uploads/2020/03/Proper-Pizza-Pasta-Quattro-Formaggi-00.jpg'

  },
  {
    id : 11,
    titlu : 'Pizza Quatro Stagioni',
    descriere : 'Toppingurile sunt împărțite în patru secțiuni, simbolizând cele patru anotimpuri.',
    imagine : 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiMOAfPdurpFrWejjHtQYm0tgqI_WoBSXOZHGck05TYlQSlzoJpeeoGm6TDfcc1N-GiWwfsBnrfXCyt8V7OInulBg6_BVdC1A8CdzTcDrpZLjqcQ91THjGXXd5v3k9tT1AFTD30AyTuFg/s1600/quattro-stagioni.jpg'


  },
  {
    id : 12,
    titlu : 'Pizza Diavola',
    descriere : 'Pentru iubitorii de gusturi picante',
    imagine : 'https://savorya.ro/wp-content/uploads/2024/07/pizza-diavolla.jpg',

  }
  ];
}
