export default function Video({ videoSrc }) {
  return (
    <div>
      <video loop controls autostart="true" autoPlay true src={videoSrc} />
    </div>
  );
}
