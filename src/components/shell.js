import * as React from 'react'

const pageStyles = {
  minHeight: '100vh',
  margin: 0,
  padding: '1.5rem 1rem', // was 2rem 1.5rem
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'radial-gradient(circle at top, #111 0, #050505 55%)',
  color: '#f5f5f5',
  fontFamily:
    'system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
}

const cardStyles = {
  width: '100%',
  maxWidth: 720,
  borderRadius: '1.25rem',
  border: '1px solid #222',
  background:
    'radial-gradient(circle at top left, #151515 0, #0f0f10 50%, #050505 100%)',
  padding: '1.5rem 1.25rem 1.25rem', // a bit smaller
}


const eyebrowStyles = {
  fontSize: '0.7rem',
  letterSpacing: '0.22em',
  textTransform: 'uppercase',
  color: '#9ca3af',
  marginBottom: '0.75rem',
}

const titleStyles = {
  fontSize: '1.6rem',
  lineHeight: 1.2,
  marginBottom: '0.75rem',
}

const paragraphStyles = {
  fontSize: '0.9rem',
  lineHeight: 1.6,
  color: '#9ca3af',
}

const gridStyles = {
  display: 'grid',
  gridTemplateColumns: '1.1fr 1fr',
  gap: '1.5rem',
}

const pillsRowStyles = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.4rem',
  margin: '1.25rem 0 0.75rem',
}

const pillStyles = {
  fontSize: '0.7rem',
  textTransform: 'uppercase',
  letterSpacing: '0.16em',
  padding: '0.25rem 0.6rem',
  borderRadius: 999,
  border: '1px solid #222',
  color: '#9ca3af',
}

const pillStrongStyles = {
  color: '#e5e5e5',
  fontWeight: 600,
}

const linksColumnStyles = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
  marginTop: '0.5rem',
  fontSize: '0.8rem',
}

const linkStyles = {
  color: '#e5e5e5',
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.3rem',
}

const linkHintStyles = {
  fontSize: '0.75rem',
  color: '#9ca3af',
}

const metaStyles = {
  marginTop: '1.5rem',
  paddingTop: '0.75rem',
  borderTop: '1px solid #222',
  display: 'flex',
  justifyContent: 'space-between',
  gap: '0.75rem',
  fontSize: '0.75rem',
  color: '#9ca3af',
  flexWrap: 'wrap',
}

const badgeStyles = {
  padding: '0.1rem 0.55rem',
  borderRadius: 999,
  border: '1px solid #222',
  fontSize: '0.7rem',
  textTransform: 'uppercase',
  letterSpacing: '0.14em',
}

const backStyles = {
  fontSize: '0.8rem',
  marginBottom: '1rem',
}

const backLinkStyles = {
  color: '#9ca3af',
  textDecoration: 'none',
}

const listStyles = {
  paddingLeft: '1rem',
  marginTop: '0.6rem',
  fontSize: '0.85rem',
  color: '#9ca3af',
}

export function Shell({ eyebrow, title, children, meta }) {
  return (
    <main style={pageStyles}>
      <div style={cardStyles}>
        {eyebrow && <div style={eyebrowStyles}>{eyebrow}</div>}
        {title && <h1 style={titleStyles}>{title}</h1>}
        {children}
        {meta && (
          <div style={metaStyles}>
            <span>{meta.left}</span>
            <span style={badgeStyles}>{meta.right}</span>
          </div>
        )}
      </div>
    </main>
  )
}

// Helper exports so we can reuse styles in pages
export const styles = {
  paragraphStyles,
  gridStyles,
  pillsRowStyles,
  pillStyles,
  pillStrongStyles,
  linksColumnStyles,
  linkStyles,
  linkHintStyles,
  backStyles,
  backLinkStyles,
  listStyles,
}
