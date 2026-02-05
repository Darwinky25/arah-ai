export function BackgroundMesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
      style={{ 
        contain: 'strict',
        willChange: 'auto',
        transform: 'translateZ(0)',
      }}
    >
      <div className="mesh-layer mesh-layer-a" />
      <div className="mesh-layer mesh-layer-b" />
      <div className="mesh-layer mesh-layer-c" />
      <div className="mesh-vignette" />
      <div className="mesh-noise" />
    </div>
  );
}
