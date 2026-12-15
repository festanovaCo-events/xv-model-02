import { buildInvitationTimeline } from './invitation-timeline';

describe('buildInvitationTimeline', () => {
  it('lists the ceremony, the reception and the waltz in that order', () => {
    const stops = buildInvitationTimeline();
    expect(stops.map((item) => item.title)).toEqual([
      'Ceremonia Religiosa',
      'Recepción',
      'Vals',
    ]);
    expect(stops.map((item) => item.time)).toEqual(['5:00 PM', '7:00 PM', '9:00 PM']);
    expect(stops[0].place).toBe('Parroquia de San Judas Tadeo');
    expect(stops[1].place).toBe('Hacienda Santa Fe');
    expect(stops[2].mapsUrl).toBe('');
  });
});
