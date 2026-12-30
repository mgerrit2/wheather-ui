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
    const entries: [keyof MunicipalityFilterParams, string | null | undefined][] = [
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
    const fallbackStatus = error.status;
    const fallbackMessage = fallbackStatus
      ? `Request failed with status ${fallbackStatus}`
      : 'Request failed';

    if (rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)) {
      const body = rawBody as Partial<ProblemDetailResponse>;
      const status = body.status ?? fallbackStatus;
      const statusMessage = status ? `Request failed with status ${status}` : 'Request failed';

      return {
        type: body.type,
        title: body.title ?? (status ? `HTTP ${status}` : 'Request failed'),
        status,
        detail: body.detail ?? statusMessage,
      };
    }

    const rawDetail = typeof rawBody === 'string' ? rawBody.trim() : '';

    return {
      title: fallbackStatus ? `HTTP ${fallbackStatus}` : 'Request failed',
      status: fallbackStatus,
      detail: rawDetail || fallbackMessage,
    };
  }
}
