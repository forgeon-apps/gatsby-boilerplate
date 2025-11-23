import * as React from 'react'
import { Shell, styles } from '../components/shell'

const FrameworkPage = () => {
  return (
    <Shell
      eyebrow="Stack"
      title="Built with Gatsby & React."
    >
      <div style={styles.backStyles}>
        <a href="/" style={styles.backLinkStyles}>
          ← Back to home
        </a>
      </div>

      <div style={styles.gridStyles}>
        <div>
          <p style={styles.paragraphStyles}>
            The site uses <strong>Gatsby</strong> on top of <strong>React</strong>.
            In playground mode it runs without any CMS, database, or extra plugins.
          </p>
        </div>

        <div>
          <div style={styles.linksColumnStyles}>
            <a href="/api/status" style={styles.linkStyles}>
              /api/status{' '}
              <span style={styles.linkHintStyles}>– health JSON</span>
            </a>
            <a href="/info" style={styles.linkStyles}>
              /info <span style={styles.linkHintStyles}>– service overview</span>
            </a>
            <a href="/api/v1" style={styles.linkStyles}>
              /api/v1 <span style={styles.linkHintStyles}>– API index</span>
            </a>
          </div>
        </div>
      </div>
    </Shell>
  )
}

export default FrameworkPage

export const Head = () => <title>Forgeon · Gatsby stack</title>
