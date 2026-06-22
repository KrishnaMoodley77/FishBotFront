import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AudioService } from './services/audio';
import { ApiService } from './services/api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule], // No HttpClientModule needed here, it's in app.config.ts
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  isRecording = false;
  isProcessing = false;
  statusMessage = 'Click to Start Speaking';

  constructor(private audioService: AudioService, private apiService: ApiService) {}

    async toggleRecording() {
    if (!this.isRecording) {
      this.isRecording = true;
      this.statusMessage = 'Listening... (Speak now)';
      await this.audioService.startRecording();
    } else {
      this.isRecording = false;
      
      // CRITICAL FIX: Await the promise so the audio data is fully collected
      const audioBlob = await this.audioService.stopRecording();
      
      console.log('Audio Blob Size:', audioBlob.size); // Helpful for debugging

      // Lowered threshold slightly to 500 bytes (a 1-second whisper is usually ~15,000 bytes)
      if (audioBlob.size < 500) {
        this.statusMessage = 'Recording too short. Please speak clearly.';
        return;
      }

      this.isProcessing = true;
      this.statusMessage = 'Processing...';
      
      try {
        const responseAudioBlob = await this.apiService.processVoice(audioBlob);
        this.audioService.playAudio(responseAudioBlob);
        this.statusMessage = 'Click to Start Speaking';
      } catch (error: any) {
        console.error('Error processing voice:', error);
        const errorMsg = error.error?.detail || 'Error occurred. Try again.';
        this.statusMessage = errorMsg;
      } finally {
        this.isProcessing = false;
      }
    }
  }
}