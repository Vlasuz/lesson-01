import { useState } from "react";

export const useTrackSelection = () => {
  const [trackId, setTrackId] = useState<string | null>(null);

  return {
    trackId,
    handleTrackSelect: (id: string | null): void => {
      setTrackId(id);
    },
  };
};
