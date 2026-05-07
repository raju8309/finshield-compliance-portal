import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DisclosureService {
  private apiUrl = 'http://localhost:8080/api/disclosures';

  constructor(private http: HttpClient) { }

  getDisclosures(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  submitDisclosure(disclosure: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, disclosure);
  }
}