import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { PauseIcon, PlayIcon } from '@hugeicons/core-free-icons';
import { MODEL_02_INFO } from '../../constants/m02-info';
import { WEDDING_INFO } from '../../shared/constants/wedding-info';
import { BackgroundMusicService } from '../../shared/services/background-music.service';
import { formatInvitationDate } from '../../shared/utils/wedding-datetime';

@Component({
  selector: 'app-m02-hero',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m02-hero.component.html',
})
export class M02HeroComponent {
  readonly playIcon = PlayIcon;
  readonly pauseIcon = PauseIcon;
  readonly hero = MODEL_02_INFO.hero;
  readonly invitation = MODEL_02_INFO.invitation;
  readonly flourish = MODEL_02_INFO.scene.flourish;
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
