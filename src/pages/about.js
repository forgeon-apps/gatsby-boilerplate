import * as React from 'react'
import { Shell, styles } from '../components/shell'

const AboutPage = () => {
  return (
    <Shell
      eyebrow="About this playground"
      title="Gatsby app wired for Forgeon."
    >
      <div style={styles.backStyles}>
        <a href="/" style={styles.backLinkStyles}>
          ← Back to home
        </a>
      </div>

      <p style={styles.paragraphStyles}>
        This tiny site is a <strong>Gatsby</strong> playground used to test how
        Forgeon talks to static builds and server functions: builds, routes,
        health checks, and simple APIs.
      </p>
      <p style={styles.paragraphStyles}>
        It&apos;s not a production site – just a safe sandbox you can deploy,
        poke, and then replace with your real project once everything feels
        right.
      </p>

      <ul style={styles.listStyles}>
        <li>Fast local dev with <code>gatsby develop</code>.</li>
        <li>Static HTML for visual checks.</li>
        <li>Gatsby Functions for JSON endpoints.</li>
      </ul>
    </Shell>
  )
}

export default AboutPage

export const Head = () => <title>Forgeon · About this Gatsby demo</title>
