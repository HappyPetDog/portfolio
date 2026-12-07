import { Component } from '@angular/core';
import { SectionSnapDirective } from './shared/directives/section-snap.directive';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { HomeComponent } from './features/home/home.component';
import { AboutComponent } from './features/about/about.component';
import { SkillsExperienceComponent } from './features/skills-experience/skills-experience.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { HobbiesComponent } from './features/hobbies/hobbies.component';
import { ContactComponent } from './features/contact/contact.component';

@Component({
  selector: 'app-root',
  imports: [
    SectionSnapDirective,
    NavbarComponent,
    HomeComponent,
    AboutComponent,
    SkillsExperienceComponent,
    ProjectsComponent,
    HobbiesComponent,
    ContactComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
