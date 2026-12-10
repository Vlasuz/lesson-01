import { TrackItem } from "./TrackItem";
import { useTracks } from "../bll/useTracks";

type Props = {
  selectedTrackId: string | null;
  onTrackSelected: (id: string | null) => void;
};

export function TracksList({ selectedTrackId, onTrackSelected }: Props) {
  const {tracks, refresh} = useTracks()

  if (tracks === null) {
    return (
      <div>
        <span>Loading...</span>
      </div>
    );
  }

  if (tracks.length === 0) {
    return (
      <div>
        <span>No tracks</span>
      </div>
    );
  }

  const handleReset = () => {
    onTrackSelected?.(null);
  };

  const handleClick = (trackId: string) => {
    onTrackSelected?.(trackId);
  };

  const handleRefreshTracks = () => {
    refresh()
  }

  return (
    <div>
      <button onClick={handleRefreshTracks}>Refresh tracks</button>
      <button onClick={handleReset}>reset</button>
      <ul>
        {tracks.map((track) => {
          return (
            <TrackItem
              key={track.id}
              track={track}
              isSelected={track.id === selectedTrackId}
              onSelect={handleClick}
            />
          );
        })}
      </ul>
    </div>
  );
}
