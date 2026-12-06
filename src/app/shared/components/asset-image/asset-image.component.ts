import { AsyncPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { AssetService } from '../../../core/services/asset.service';

/**
 * Renders a Supabase Storage image with an immediate local fallback.
 * The fallback stays visible while the public URL resolves and if the
 * requested object does not exist.
 */
@Component({
  selector: 'app-asset-image',
  imports: [AsyncPipe],
  templateUrl: './asset-image.component.html',
  styleUrl: './asset-image.component.scss',
})
export class AssetImageComponent {
  readonly storagePath = input.required<string>();
  readonly fallback = input.required<string>();
  readonly alt = input.required<string>();
  readonly priority = input<boolean>(false);

  private readonly assets = inject(AssetService);
  private readonly failed = signal(false);

  protected readonly resolved$ = computed(() =>
    this.assets.url(this.storagePath(), this.fallback()),
  );
  protected readonly source = computed(() => (this.failed() ? this.fallback() : null));

  protected onError(): void {
    this.failed.set(true);
  }
}
