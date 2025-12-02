import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { Character, CharacterBuild } from '../../../core/models/character';
import { CharacterService } from '../../../core/services/character.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-character-detail',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, RouterLink],
  templateUrl: './character-detail.component.html',
  styleUrls: ['./character-detail.component.scss']
})
export class CharacterDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly characterService = inject(CharacterService);

  character?: Character;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!isNaN(id)) {
      this.characterService.getCharacterById(id).subscribe((c) => {
        this.character = c;
      });
    }
  }

  trackBuild(index: number, build: CharacterBuild): string {
    return build.name + index;
  }
}
