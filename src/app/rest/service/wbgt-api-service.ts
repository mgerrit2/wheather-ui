import { inject, Injectable } from '@angular/core';
import { WbgtResponse } from '../dto/wbgt/WbgtResponse';
import { Observable } from 'rxjs';
import { WbgtParameterDTO } from '../dto/wbgt/WbgtParameterDTO';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class WbgtApiService {

  private readonly http = inject(HttpClient);
  // Adjust to match your Spring Boot controller mapping (e.g. /api/wbgt/calculate)
  private readonly baseUrl = '/api/wbgt';

  calculate(params: WbgtParameterDTO): Observable<WbgtResponse> {
    return this.http.post<WbgtResponse>(`${this.baseUrl}/calculate`, params);
  }

}
