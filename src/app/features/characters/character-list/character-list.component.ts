import { Component, OnInit, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { Character } from '../../../core/models/character';
import { CharacterService } from '../../../core/services/character.service';
import { CharacterCard } from '../../../shared/character-card/character-card';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink, ReactiveFormsModule, CharacterCard],
  templateUrl: './character-list.component.html',
  styleUrls: ['./character-list.component.scss']
})
export class CharacterListComponent implements OnInit {
  private readonly characterService = inject(CharacterService);

  characters: Character[] = [];

  readonly filters = new FormGroup({
    search: new FormControl<string>(''),
    element: new FormControl<string>('all'),
    rarity: new FormControl<string>('all')
  });

  get filteredCharacters(): Character[] {
    const search = (this.filters.value.search ?? '').toLowerCase().trim();
    const element = this.filters.value.element ?? 'all';
    const rarity = this.filters.value.rarity ?? 'all';

    return this.characters.filter((c) => {
      const name = c.name.toLowerCase();
      const description = c.description.toLowerCase();
      const elementText = c.element.toLowerCase();

      // If user types a single character, match only by prefix (startsWith)
      // For longer queries, allow contains (includes) for more flexible search
      let matchesSearch = false;
      if (!search) {
        matchesSearch = true;
      } else if (search.length <= 2) {
        // For short queries (1-2 chars) match only by name prefix to avoid
        // mid-word matches and element collisions (user expects 'a' -> names
        // starting with 'a' only, not elements starting with 'a').
        matchesSearch = name.startsWith(search);
      } else {
        // For longer queries allow contains (more flexible)
        matchesSearch =
          name.includes(search) || description.includes(search) || elementText.includes(search);
      }

      const matchesElement = element === 'all' || c.element === element;
      const matchesRarity =
        rarity === 'all' || c.rarity === Number(rarity);

      return matchesSearch && matchesElement && matchesRarity;
    });
  }

  ngOnInit(): void {
    this.characterService.getCharacters().subscribe((chars) => {
      this.characters = chars;
    });
  }
}
