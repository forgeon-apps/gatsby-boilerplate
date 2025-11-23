import * as React from 'react'
import { Shell, styles } from '../components/shell'

const InfoPage = () => {
  return (
    <Shell
      eyebrow="Service info"
      title="gatsby-playground · Forgeon-ready site"
    >
      <div style={styles.backStyles}>
        <a href="/" style={styles.backLinkStyles}>
          ← Back to home
        </a>
      </div>

      <div style={styles.gridStyles}>
        <div>
          <p style={styles.paragraphStyles}>
            This instance exposes a couple of HTML pages and JSON endpoints (via
            Gatsby Functions) so you can quickly verify that traffic is reaching
            the runtime correctly.
          </p>

          <ul style={styles.listStyles}>
            <li>Check that the site builds and serves correctly.</li>
            <li>Wire health checks to <code>/api/status</code>.</li>
            <li>Inspect logs and latency from Forgeon.</li>
          </ul>
        </div>

        <div>
          <div style={styles.linksColumnStyles}>
            <a href="/" style={styles.linkStyles}>
              / <span style={styles.linkHintStyles}>– landing page</span>
            </a>
            <a href="/api/v1" style={styles.linkStyles}>
              /api/v1{' '}
              <span style={styles.linkHintStyles}>– JSON index for API v1</span>
            </a>
            <a
              href="https://forgeon.io"
              target="_blank"
              rel="noreferrer"
              style={styles.linkStyles}
            >
              forgeon.io{' '}
              <span style={styles.linkHintStyles}>
                – learn more about the platform
              </span>
            </a>
          </div>
        </div>
      </div>
    </Shell>
  )
}

export default InfoPage

export const Head = () => <title>Forgeon · Gatsby · Info</title>
