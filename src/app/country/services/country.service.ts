import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from '../../../environments/environment';
import { RESTCountriesResponse } from '../interfaces/rest-countries.interfaces';
import { map, Observable, catchError, throwError, delay, of, tap } from 'rxjs';
import type { Country } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country.mappers';
import { Region } from '../interfaces/region.type';

const API_URL = 'https://api.restcountries.com/countries/v5';

// Máximo de resultados por petición en el plan gratuito
const MAX_RESULTS = 100;

const RESPONSE_FIELDS = [
  'names.common',
  'names.translations.spa',
  'codes.alpha_2',
  'capitals',
  'flag.emoji',
  'flag.url_svg',
  'population',
  'region',
  'subregion',
].join(',');

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<Region, Country[]>();

  private getCountries( path: string, params: Record<string, string> = {} ): Observable<Country[]> {
    return this.http
      .get<RESTCountriesResponse>(`${API_URL}/${path}`, {
        headers: { Authorization: `Bearer ${environment.restCountriesApiKey}` },
        params: { ...params, limit: MAX_RESULTS, response_fields: RESPONSE_FIELDS },
      })
      .pipe(
        map(({ data }) => CountryMapper.mapRestCountryArrayToCountryArray(data.objects)),
      );
  }

  searchByCapital( query: string ): Observable<Country[]> {
    query = query.toLowerCase();

    //console.log(`emitiendo valor ${query}`);
    //return of([]);

    if (this.queryCacheCapital.has(query)){
      return of(this.queryCacheCapital.get(query) ?? []);
    }

    console.log(`Llegando al servidor por ${query}`);

    return this.getCountries('capitals', { q: query })
      .pipe(
        tap((countries) => this.queryCacheCapital.set(query, countries)),
        catchError(error => {
          console.log('Error fetching ', error);

          return throwError(() => new Error(`No se pudo obtener países con ese query: ${query}`))
        })
      );
    }

    searchByCountry( query: string ) {
      query = query.toLowerCase();

      if ( this.queryCacheCountry.has(query) ) {
        return of( this.queryCacheCountry.get(query) ?? [] );
      }

      console.log(`Llegando al servidor por ${query}`);

      return this.getCountries('name', { q: query })
        .pipe(
          tap((countries) => this.queryCacheCountry.set(query, countries)),
          delay(1500),
          catchError(error => {
            console.log('Error fetching ', error);

            return throwError(() => new Error(`No se pudo obtener países con ese query: ${query}`))
          })
        );
    }

    searchByRegion( region: Region ) {
      if ( this.queryCacheRegion.has(region) ) {
        return of( this.queryCacheRegion.get(region) ?? [] );
      }

      console.log(`Llegando al servidor por ${region}`);

      return this.getCountries(`region/${region}`)
        .pipe(
          tap((countries) => this.queryCacheRegion.set(region, countries)),
          catchError(error => {
            console.log('Error fetching ', error);

            return throwError(() => new Error(`No se pudo obtener países con ese query: ${region}`))
          })
        );
    }
    searchCountryyAlphaCode( code: string ) {
      return this.getCountries(`codes.alpha_2/${encodeURIComponent(code)}`)
        .pipe(
          map(countries => {
            const country = countries.at(0);
            // La v5 responde 200 con una lista vacía si el código no existe
            if ( !country ) throw new Error('País no encontrado');
            return country;
          }),
          catchError(error => {
            console.log('Error fetching ', error);

            return throwError(() => new Error(`No se pudo obtener países con ese codígo: ${code}`))
          })
        );
    }
}
