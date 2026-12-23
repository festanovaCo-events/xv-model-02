import { WEDDING_INFO } from '../constants/identity/wedding.constant';
import { formatInvitationDate, formatLongDate, formatModelTime } from './wedding-datetime';

describe('wedding datetime', () => {
  const ceremonyStart = '2026-09-12T17:00:00-05:00';
  const partyStart = '2026-09-12T19:30:00-05:00';

  it('builds the confirmation deadline label from the deadline instant', () => {
    expect(formatLongDate('2026-11-20T23:59:59-05:00')).toBe('20 de noviembre de 2026');
    expect(WEDDING_INFO.confirmation.deadlineLabel).toBe('20 de noviembre de 2026');
    expect(formatInvitationDate('2026-12-29T17:00:00-05:00')).toBe('29 DE DICIEMBRE DE 2026');
  });

  it('formats ceremony and party times', () => {
    expect(formatModelTime(ceremonyStart)).toBe('5:00 PM');
    expect(formatModelTime(partyStart)).toBe('7:30 PM');
  });
});
