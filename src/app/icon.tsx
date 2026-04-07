import { ImageResponse } from 'next/og';

// Image metadata
export const size = {
  width: 512,
  height: 512,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0b0f19',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '110px',
          paddingLeft: '15px', // Accounts for letter spacing offset for visual center
        }}
      >
        {/* Glow behind the text */}
        <div
          style={{
            position: 'absolute',
            width: '250px',
            height: '250px',
            background: '#3b82f6',
            filter: 'blur(80px)',
            opacity: 0.4,
            borderRadius: '50%',
          }}
        />
        
        {/* The Text */}
        <div
          style={{
            position: 'relative',
            fontSize: 270,
            fontWeight: 900,
            color: 'white',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            letterSpacing: '-0.06em',
            margin: 0,
            lineHeight: 1,
            textShadow: '0 0 40px rgba(59, 130, 246, 0.4)',
          }}
        >
          AP
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
