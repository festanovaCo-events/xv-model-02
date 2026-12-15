import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { PauseIcon, PlayIcon } from '@hugeicons/core-free-icons';
import { MODEL_INFO } from '../../constants/model-info';
import { WEDDING_INFO } from '../../shared/constants/wedding-info';
import { BackgroundMusicService } from '../../shared/services/background-music.service';
import { formatInvitationDate } from '../../shared/utils/wedding-datetime';

@Component({
  selector: 'app-model-hero',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './model-hero.component.html',
})
export class ModelHeroComponent {
  readonly playIcon = PlayIcon;
  readonly pauseIcon = PauseIcon;
  readonly hero = MODEL_INFO.hero;
  readonly invitation = MODEL_INFO.invitation;
  readonly flourish = MODEL_INFO.scene.flourish;
  readonly dateLabel = formatInvitationDate(WEDDING_INFO.dates.weddingDate);

  constructor(private readonly music: BackgroundMusicService) {}

  get playing(): boolean {
    return this.music.isPlaying;
  }

  get playLabel(): string {
    return this.playing ? this.hero.pauseLabel : this.hero.playLabel;
  }

  toggleMusic(): void {
    this.music.toggle();
  }
}
