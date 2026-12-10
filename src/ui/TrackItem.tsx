import clsx from "clsx";
import type { TrackListItemResource } from "../dal/api";
import styles from "./TrackItem.module.css";

type Props = {
  isSelected: boolean;
  onSelect: (trackId: string) => void;
  track: TrackListItemResource;
};

export function TrackItem({ onSelect, track, isSelected }: Props) {
  const handleClick = () => onSelect?.(track.id);

  const className = clsx({
    [styles.track]: true,
    [styles.selected]: isSelected,
  });

  return (
    <li key={track.id} className={className}>
      <div onClick={handleClick}>{track.attributes.title}</div>
      <audio controls src={track.attributes.attachments[0].url}></audio>
    </li>
  );
}
