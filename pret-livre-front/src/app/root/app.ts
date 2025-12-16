import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Language } from '../shared/core/enum/language.enum';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  title = 'pret-livre-front';
  private translate = inject(TranslateService);
  
  ngOnInit(): void {
    this.translate.use(Language.FR);
  }
}