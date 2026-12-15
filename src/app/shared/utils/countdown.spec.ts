import { countdownParts } from './countdown';

describe('countdownParts', () => {
  const target = '2026-12-29T17:00:00-05:00';

  it('splits the remaining time and leaves days unpadded', () => {
    const now = new Date('2026-12-27T21:47:13-05:00').getTime();
    expect(countdownParts(target, now)).toEqual({
      days: '1',
      hours: '19',
      minutes: '12',
      seconds: '47',
    });
  });

  it('returns zeros once the celebration has started', () => {
    const now = new Date('2026-12-29T17:00:00-05:00').getTime();
    expect(countdownParts(target, now)).toEqual({
      days: '0',
      hours: '00',
      minutes: '00',
      seconds: '00',
    });
  });
});
