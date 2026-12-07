// Streaming channels for T Mitch Machine, matching the "Listen" menu on
// music.tmitchmachine.com (DistroKid distribution). Logos come from Simple Icons.
const CHANNELS = [
  { name: "Spotify", icon: "spotify", href: "https://open.spotify.com/artist/1uW7huNRiJlmA3Uo0CpeVb" },
  { name: "Apple Music", icon: "applemusic", href: "https://music.apple.com/us/artist/t-mitch-machine/1721854231" },
  { name: "YouTube Music", icon: "youtubemusic", href: "https://music.youtube.com/channel/UCiwjRvABoxGm6dCDGZ3TRhA" },
  { name: "Amazon Music", icon: "amazonmusic", href: "https://music.amazon.ca/artists/B0CQK7VGDX/t-mitch-machine" },
  { name: "Pandora", icon: "pandora", href: "https://www.pandora.com/artist/t-mitch-machine/AR356f5tcmZ32k9" },
  { name: "iHeartRadio", icon: "iheartradio", href: "https://www.iheart.com/artist/t-mitch-machine-42018593/" },
  { name: "Tidal", icon: "tidal", href: "https://listen.tidal.com/artist/48695755" },
  { name: "Deezer", icon: "deezer", href: "https://www.deezer.com/us/artist/247330262" },
];

const styles = `
  /* Same card grid as the Media page */
  .media-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    min-height: 180px;
    padding: 24px 18px;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    transition: all 0.2s ease;
    background: #fff;
    text-align: center;
    gap: 8px;
  }

  .media-card:hover {
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
    transform: translateY(-4px);
    text-decoration: none;
  }

  .media-card h4 {
    margin: 8px 0;
  }

  .media-logo {
    width: 32px;
    height: 32px;
    margin-bottom: 12px;
    object-fit: contain;
  }
`;

export default function MusicPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="section-container">
        <div className="container">
          <div className="row">
            <div className="col-sm-8 col-sm-offset-2 section-container-spacer">
              <div className="text-center">
                <h1 className="h2">08 : Music</h1>
                <p>Listen to T Mitch Machine on your favorite streaming service.</p>
              </div>
            </div>
          </div>
          <div className="row">
            {CHANNELS.map((channel) => (
              <div className="col-sm-6 col-md-3" key={channel.name}>
                <a className="media-card" href={channel.href} target="_blank" rel="noopener noreferrer">
                  <div>
                    <img
                      className="media-logo"
                      src={`https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/${channel.icon}.svg`}
                      alt={`${channel.name} logo`}
                    />
                  </div>
                  <h4>{channel.name}</h4>
                  <span className="btn btn-default btn-sm">Listen</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
