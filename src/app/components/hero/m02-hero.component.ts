import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import PauseIcon from '@hugeicons/core-free-icons/PauseIcon';
import PlayIcon from '@hugeicons/core-free-icons/PlayIcon';
import { MODEL_02_ASSETS } from '../../constants/assets/m02.constant';
import { MODEL_02_INFO } from '../../constants/copy/m02.constant';
import { MODEL_02_IDENTITY } from '../../constants/identity/m02.constant';
import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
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
  readonly identity = MODEL_02_IDENTITY;
  readonly assets = MODEL_02_ASSETS;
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
