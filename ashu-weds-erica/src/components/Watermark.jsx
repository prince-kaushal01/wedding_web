const Watermark = () => {
  // Generate a grid of watermark text that covers the viewport even after
  // rotation — we need extra rows/cols so diagonal corners aren't blank.
  const rows = 14
  const cols = 6
  const items = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      items.push(
        <span
          key={`${r}-${c}`}
          style={{
            display: 'inline-block',
            whiteSpace: 'nowrap',
            padding: '30px 40px',
            fontSize: 'clamp(14px, 2.5vw, 22px)',
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontWeight: 600,
            fontStyle: 'italic',
            color: 'rgba(255, 255, 255, 0.13)',
            letterSpacing: '3px',
            textTransform: 'lowercase',
            userSelect: 'none',
            WebkitUserSelect: 'none',
          }}
        >
          pryaxis.in
        </span>
      )
    }
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        overflow: 'hidden',
        // Block any attempt to screenshot/copy — not bulletproof but adds
        // friction for casual screen-grabs.
        WebkitUserSelect: 'none',
        userSelect: 'none',
      }}
    >
      {/* Inner container is oversized and rotated so the diagonal text
          fills every corner of the viewport without gaps. */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '200%',
          height: '200%',
          transform: 'translate(-50%, -50%) rotate(-30deg)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {Array.from({ length: rows }, (_, r) => (
          <div
            key={r}
            style={{
              display: 'flex',
              justifyContent: 'center',
              width: '100%',
            }}
          >
            {Array.from({ length: cols }, (_, c) => (
              <span
                key={c}
                style={{
                  display: 'inline-block',
                  whiteSpace: 'nowrap',
                  padding: '28px 50px',
                  fontSize: 'clamp(14px, 2.5vw, 20px)',
                  fontFamily: 'Arial, Helvetica, sans-serif',
                  fontWeight: 600,
                  fontStyle: 'italic',
                  color: 'rgba(255, 255, 255, 0.13)',
                  letterSpacing: '3px',
                  textTransform: 'lowercase',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                }}
              >
                pryaxis.in
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Watermark
