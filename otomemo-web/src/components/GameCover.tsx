type Props = { title: string; coverUrl: string | null };

export default function GameCover({ title, coverUrl }: Props) {
  return coverUrl ? (
    <img className="game-cover" src={coverUrl} alt={title} />
  ) : (
    <div className="game-cover">{title}</div>
  );
}
