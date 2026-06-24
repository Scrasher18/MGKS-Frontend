import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrabajadorService {
  private apiUrl = 'http://localhost:8080/api/usuarios';

  constructor(private http: HttpClient) {}

  private getAuthHeaders() {
    const token = localStorage.getItem('token'); 
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  listarTodo(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  guardar(trabajador: any): Observable<string> {
    return this.http.post(this.apiUrl, trabajador, { 
      headers: this.getAuthHeaders(),
      responseType: 'text' 
    });
  }

 
  actualizar(dni: string, trabajador: any): Observable<string> {
    return this.http.put(`${this.apiUrl}/${dni}`, trabajador, {
      headers: this.getAuthHeaders(),
      responseType: 'text' 
    });
  }

  eliminar(dni: string): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${dni}`, { 
      headers: this.getAuthHeaders(),
      responseType: 'text' 
    });
  }
}