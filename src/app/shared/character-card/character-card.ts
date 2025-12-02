import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Character } from '../../core/models/character';

@Component({
  selector: 'app-character-card',
  standalone: true,
  imports: [NgIf, NgClass, RouterLink],
  templateUrl: './character-card.html',
  styleUrl: './character-card.scss',
})
export class CharacterCard {
  @Input() character!: Character;
  @Input() clickable = true;
  @Output() selected = new EventEmitter<Character>();
  
  // Return the image src: prefer user-uploaded image saved in localStorage
  get imageSrc(): string {
    try {
      const key = 'custom-image-' + this.character.id;
      const custom = localStorage.getItem(key);
      return custom ? custom : this.character.image;
    } catch {
      return this.character.image;
    }
  }

  // Handle file input change: store image as data URL in localStorage
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const key = 'custom-image-' + this.character.id;
        localStorage.setItem(key, reader.result as string);
      } catch (e) {
        console.error('Unable to save image to localStorage', e);
      }
    };
    reader.readAsDataURL(file);
  }
  onClick(): void {
    this.selected.emit(this.character);
  }
}
