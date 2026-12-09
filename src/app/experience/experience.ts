import { Component } from '@angular/core';
import { experience } from '../content';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
})
export class Experience {
  protected readonly experience = experience;
}
