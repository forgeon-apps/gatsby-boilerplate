import * as React from 'react'
import { Shell, styles } from '../components/shell'

const IndexPage = () => {
  return (
    <Shell
      eyebrow="Forgeon · Gatsby playground"
      title="Gatsby boilerplate, ready for deploy tests."
      meta={{
        left: 'Try deploying this to Forgeon as a simple Gatsby playground.',
        right: 'localhost:8000',
      }}
    >
      <div style={styles.gridStyles}>
        <div>
          <p style={styles.paragraphStyles}>
            This site is a small <strong>Gatsby</strong> app you can use to test
            routing, HTML rendering, and simple JSON APIs (via Gatsby Functions)
            inside Forgeon or on your local machine.
          </p>

          <div style={styles.pillsRowStyles}>
            <div style={styles.pillStyles}>
              <strong style={styles.pillStrongStyles}>GET</strong> /
            </div>
            <div style={styles.pillStyles}>Gatsby · React</div>
            <div style={styles.pillStyles}>Playground mode (no CMS / no DB)</div>
          </div>
        </div>

        <div>
          <div style={styles.linksColumnStyles}>
            <a href="/info" style={styles.linkStyles}>
              /info <span style={styles.linkHintStyles}>– service overview</span>
            </a>
            <a href="/about" style={styles.linkStyles}>
              /about{' '}
              <span style={styles.linkHintStyles}>
                – what this boilerplate is for
              </span>
            </a>
            <a href="/framework" style={styles.linkStyles}>
              /framework{' '}
              <span style={styles.linkHintStyles}>
                – stack: Gatsby, React, etc.
              </span>
            </a>
            <a href="/api/status" style={styles.linkStyles}>
              /api/status{' '}
              <span style={styles.linkHintStyles}>– JSON health endpoint</span>
            </a>
            <a href="/api/v1" style={styles.linkStyles}>
              /api/v1{' '}
              <span style={styles.linkHintStyles}>– JSON API index</span>
            </a>
          </div>
        </div>
      </div>
    </Shell>
  )
}

export default IndexPage

export const Head = () => <title>Forgeon · Gatsby playground</title>
