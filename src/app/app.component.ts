import { Component } from '@angular/core';
import { NgForOf } from '@angular/common';
import { RouterLink,RouterOutlet,RouterLinkActive} from '@angular/router'; // IMPORTĂ RouterLink

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLinkActive, RouterOutlet,RouterLink], // Adaugă RouterLink aici
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
    scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      openInNewTab(url: string) {
        window.open(url, '_blank');
      }
      
      
      
}

/*
<script>
    // Afișează butonul când dai scroll jos
    window.onscroll = function() {
        let btn = document.getElementById("scrollBtn");
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            btn.style.display = "block";
        } else {
            btn.style.display = "none";
        }
    };

    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }I a
</script>
*/