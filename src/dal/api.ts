export type TrackDetailsResource = {
  id: string;
  attributes: {
    title: string;
    lyrics: string | null;
  };
};

type GetTrackDetailsOutput = {
 data: TrackDetailsResource 
}

export const getTrack = (trackId: string) => {
  const promise: Promise<GetTrackDetailsOutput> = fetch(
    "https://musicfun.it-incubator.app/api/1.0/playlists/tracks/" + trackId,
    {
      headers: {
        "api-key": "1dbc90d0-f1bd-401b-961b-ece3cde74a81",
      },
    },
  ).then((res) => res.json());

  return promise;
};

type TrackAttachment = {
  url: string;
};

type TrackListItemAttributes = {
  title: string;
  attachments: Array<TrackAttachment>;
};

export type TrackListItemResource = {
  attributes: TrackListItemAttributes;
  id: string;
};

type GetTrackListOutput = {
    data: Array<TrackListItemResource>
}

export const getTracks = () => {
  const promise: Promise<GetTrackListOutput> = fetch("https://musicfun.it-incubator.app/api/1.0/playlists/tracks", {
    headers: {
      "api-key": "1dbc90d0-f1bd-401b-961b-ece3cde74a81",
    },
  }).then((res) => res.json());

  return promise;
};
