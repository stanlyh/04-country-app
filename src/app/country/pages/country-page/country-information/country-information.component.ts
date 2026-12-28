import { Component, computed, input, ChangeDetectionStrategy } from '@angular/core';
import { Country } from '../../../interfaces/country.interface';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'country-information-page',
  imports: [ DecimalPipe ],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './country-information.component.html',
})
export class CountryInformationComponent {

  country = input.required<Country>();

  currentYear = computed(()=> {
    return new Date().getFullYear();
  });
}
