import { TracksList } from "./ui/TracksList";
import { TrackDetail } from "./ui/TrackDetail";
import { useTrackSelection } from "./bll/useTrackSelection";

export function MainPage() {
  const { trackId, handleTrackSelect } = useTrackSelection();

  return (
    <div style={{ display: "flex", gap: "30px" }}>
      <TracksList
        selectedTrackId={trackId}
        onTrackSelected={handleTrackSelect}
      />
      <TrackDetail trackId={trackId} />

      {/* <Counter />
      <CounterForChildren /> */}
    </div>
  );
}
