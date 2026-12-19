import { Icon } from '../Icon';

export function PointList({ points }: { points: string[] }) {
  return (
    <ul className="points">
      {points.map((point) => (
        <li key={point}>
          <Icon name="check" size={18} />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}
