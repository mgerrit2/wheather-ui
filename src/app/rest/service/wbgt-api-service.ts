import { inject, Injectable } from '@angular/core';
import { WbgtResponse } from '../dto/wbgt/WbgtResponse';
import { Observable } from 'rxjs';
import { WbgtParameterDTO } from '../dto/wbgt/WbgtParameterDTO';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WbgtApiService {
  private readonly http = inject(HttpClient);
  // Adjust to match your Spring Boot controller mapping (e.g. /api/wbgt/calculate)
  private readonly url = '/api/v1/wbgt';

  calculate(params: WbgtParameterDTO): Observable<WbgtResponse> {
    return this.http.post<WbgtResponse>(`${environment.apiUrl}${this.url}/calculate`, params);
  }
}
