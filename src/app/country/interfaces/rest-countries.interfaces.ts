// Respuesta de REST Countries v5: https://restcountries.com/docs/countries
// Solo se incluyen los campos que la app solicita con `response_fields`.
export interface RESTCountriesResponse {
  data: {
    objects: RESTCountry[];
  };
}

export interface RESTCountry {
  names:      Names;
  codes:      Codes;
  capitals?:  Capital[];
  flag:       Flag;
  population: number;
  region:     string;
  subregion:  string;
}

export interface Names {
  common:        string;
  translations?: { [key: string]: Translation };
}

export interface Translation {
  common:   string;
  official: string;
}

export interface Codes {
  alpha_2: string;
}

export interface Capital {
  name: string;
}

export interface Flag {
  emoji:   string;
  url_svg: string;
}
