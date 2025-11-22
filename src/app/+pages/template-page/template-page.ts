import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-template-page',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './template-page.html',
  styleUrl: './template-page.css',
})
export class TemplatePage {

}
