import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  // Points to your local Python FastAPI backend
  private baseUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  async processVoice(audioBlob: Blob): Promise<Blob> {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.webm');

    return firstValueFrom(
      this.http.post(`${this.baseUrl}/process-voice`, formData, { 
        responseType: 'blob' 
      })
    );
  }
}