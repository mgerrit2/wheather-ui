import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { BelgiumPostalCodeResponse } from '../dto/belgium-postal/BelgiumPostalCodeResponse';
import { catchError, Observable, throwError } from 'rxjs';
import { MunicipalityFilterParams } from '../dto/belgium-postal/MunicipalityFilterParams';
import { ProblemDetailResponse } from '../dto/ProblemDetailResponse';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BelgiumMunicipalityService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/v1/municipality';

  getMunicipalities(filters: MunicipalityFilterParams = {}): Observable<BelgiumPostalCodeResponse> {
    const params = this.buildParams(filters);

    return this.http
      .get<BelgiumPostalCodeResponse>(environment.apiUrl + this.url, { params })
      .pipe(catchError((error: HttpErrorResponse) => this.handleError(error)));
  }

  private buildParams(filters: MunicipalityFilterParams): HttpParams {
    let params = new HttpParams();
    const entries: Array<[keyof MunicipalityFilterParams, string | null | undefined]> = [
      ['province', filters.province],
      ['code', filters.code],
      ['name', filters.name],
    ];

    for (const [key, rawValue] of entries) {
      const value = rawValue?.trim();
      if (value) {
        params = params.set(key, value);
      }
    }

    return params;
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    return throwError(() => this.extractProblemDetail(error));
  }

  private extractProblemDetail(error: HttpErrorResponse): ProblemDetailResponse {
    const rawBody = error.error;

    if (rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)) {
      const body = rawBody as Partial<ProblemDetailResponse>;
      return {
        type: body.type,
        title: body.title ?? (error.statusText || 'Request failed'),
        status: body.status ?? error.status,
        detail: body.detail ?? error.message,
      };
    }

    return {
      title: error.statusText || 'Request failed',
      status: error.status,
      detail: typeof rawBody === 'string' && rawBody.trim() ? rawBody : error.message,
    };
  }
}
