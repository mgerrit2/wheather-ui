import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { CurrentWeatherResponse } from '../dto/CurrentWeatherResponse';
import { ProblemDetailResponse } from '../dto/ProblemDetailResponse';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private readonly http = inject(HttpClient);

  // Uses Angular dev proxy (recommended) so CORS/WSL ports stay clean.
  // Or set to 'http://localhost:8080/api/v1/wheatherdata' if calling directly.
  private readonly url = '/api/v1/wheatherdata';

  getCurrentWeather(city: string): Observable<CurrentWeatherResponse> {
    const trimmed = city.trim().normalize('NFC');
    const params = new HttpParams().set('city', trimmed);

    return this.http
      .get<CurrentWeatherResponse>(environment.apiUrl + this.url, { params })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  private handleError(err: HttpErrorResponse) {
    const problem = err.error as ProblemDetailResponse | null;
    const message =
      problem?.detail ||
      problem?.title ||
      (err.status === 0
        ? 'Cannot reach the weather API server.'
        : `Request failed (${err.status}).`);

    return throwError(() => new Error(message));
  }
}
