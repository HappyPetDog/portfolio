import { Component, ElementRef, signal, viewChild } from '@angular/core';
import type { Project } from '../../core/models/portfolio.models';
import { PROJECTS } from '../../data/portfolio.data';
import { AssetImageComponent } from '../../shared/components/asset-image/asset-image.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [
    AssetImageComponent,
    IconComponent,
    SectionHeadingComponent,
    RevealDirective,
  ],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
  readonly activeProject = signal<Project | null>(null);

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('projectDialog');

  openProject(project: Project): void {
    this.activeProject.set(project);
    document.documentElement.classList.add('ModalOpen');

    const dialog = this.dialog()?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  closeProject(): void {
    this.dialog()?.nativeElement.close();
  }

  onDialogClose(): void {
    this.activeProject.set(null);
    document.documentElement.classList.remove('ModalOpen');
  }

  onBackdropClick(event: MouseEvent): void {
    // Clicking the ::backdrop surfaces as a click on the dialog element itself.
    if (event.target === this.dialog()?.nativeElement) {
      this.closeProject();
    }
  }
}
