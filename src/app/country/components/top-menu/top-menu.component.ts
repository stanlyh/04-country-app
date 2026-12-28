import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'country-top-menu',
  imports: [ RouterLink, RouterLinkActive ],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './top-menu.component.html',
})
export class TopMenuComponent { }
