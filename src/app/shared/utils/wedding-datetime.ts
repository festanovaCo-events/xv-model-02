const TIME_ZONE = 'America/Bogota';

interface ZonedParts {
  year: number;
  month: number;
  day: number;
  monthName: string;
}

function readZonedParts(iso: string): ZonedParts {
  const date = new Date(iso);
  const values = new Map(
    new Intl.DateTimeFormat('es-CO', {
      timeZone: TIME_ZONE,
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
      .formatToParts(date)
      .map((part) => [part.type, part.value]),
  );

  return {
    year: Number(values.get('year')),
    month: Number(
      new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'numeric' }).format(date),
    ),
    day: Number(values.get('day')),
    monthName: values.get('month') ?? '',
  };
}

export function formatLongDate(iso: string): string {
  const parts = readZonedParts(iso);
  return `${parts.day} de ${parts.monthName} de ${parts.year}`;
}

export function formatBannerDate(iso: string): string {
  const parts = readZonedParts(iso);
  const day = String(parts.day).padStart(2, '0');
  const month = String(parts.month).padStart(2, '0');
  return `${day}.${month}.${parts.year}`;
}

export function formatInvitationDate(iso: string): string {
  const parts = readZonedParts(iso);
  return `${parts.day} DE ${parts.monthName.toLocaleUpperCase('es-CO')} DE ${parts.year}`;
}

export function formatModelTime(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(iso));
}
