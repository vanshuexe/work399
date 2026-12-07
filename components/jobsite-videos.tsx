const clips = [
  { id: "jobsite-clip-01", title: "Equipment and materials on site", width: 480, height: 848 },
  { id: "jobsite-clip-02", title: "Interior steel stud framing", width: 464, height: 832 },
];

export default function JobsiteVideos() {
  return <section className="section jobsite-videos" aria-labelledby="jobsite-videos-heading">
    <div className="section-label"><span className="red-dash" /> FROM THE FIELD</div>
    <h2 id="jobsite-videos-heading">JOBSITE VIDEOS</h2>
    <div className="jobsite-video-grid">
      {clips.map(clip => <figure key={clip.id}>
        <video aria-label={`${clip.title} (silent video)`} controls muted playsInline preload="none" width={clip.width} height={clip.height} poster={`/work/${clip.id}.webp`}>
          <source src={`/work/${clip.id}.mp4`} type="video/mp4" />
          <a href={`/work/${clip.id}.mp4`}>Open video</a>
        </video>
        <figcaption>{clip.title}</figcaption>
      </figure>)}
    </div>
  </section>;
}
