// Аватар-инициалы в приглушённой палитре (без внешних изображений)

const TONES = ['#7A8B99', '#88929E', '#5E6B76', '#9AA7B0', '#6C7A89', '#C9A84C', '#B8C1C9'];

export default function Avatar({ name = '?', tone = 0, size = 36 }) {
  const color = TONES[((tone % TONES.length) + TONES.length) % TONES.length];
  const initials = String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <span
      className="avatar"
      style={{
        width: size,
        height: size,
        background: color + '1f',
        color: color,
        borderColor: color + '45',
        fontSize: Math.max(11, Math.round(size * 0.36)),
      }}
    >
      {initials}
    </span>
  );
}
