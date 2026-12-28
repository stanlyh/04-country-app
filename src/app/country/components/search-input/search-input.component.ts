import { Component, effect, input, linkedSignal, output, signal, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './search-input.component.html',
})
export class SearchInputComponent {

  placeholder = input('Buscar');
  debounceTime = input(600);
  initialValue = input<string>();

  value = output<string>();

  inputValue = linkedSignal<string>(() => this.initialValue() ?? '' );

  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue();

    const timeout = setTimeout(()=> {
      this.value.emit(value);
    }, this.debounceTime());

    onCleanup(()=> {
      clearTimeout(timeout);
    });
  });

}
