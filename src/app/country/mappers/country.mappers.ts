import type { Country } from "../interfaces/country.interface";
import type { RESTCountry } from "../interfaces/rest-countries.interfaces";



export class CountryMapper {


  static mapRestCountryToCountry( restCountry: RESTCountry ): Country {
    return {
      capital: restCountry.capitals?.map(({ name }) => name).join(', ') ?? '',
      cca2: restCountry.codes.alpha_2,
      flag: restCountry.flag.emoji,
      flagSvg: restCountry.flag.url_svg,
      name: restCountry.names.translations?.['spa']?.common ?? restCountry.names.common,
      population: restCountry.population,

      region: restCountry.region,
      subRegion: restCountry.subregion,
    };
  }

  static mapRestCountryArrayToCountryArray(
    restCountries: RESTCountry[]
  ): Country[] {
    return restCountries.map(this.mapRestCountryToCountry);
  }
}
