// src/app/pipes/uppercase-skills.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'uppercaseSkills'
})
export class UppercaseSkillsPipe implements PipeTransform {
  transform(value: string): string {
    return value ? value.toUpperCase() : value;
  }
}
