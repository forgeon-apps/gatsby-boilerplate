import * as React from 'react'
import { Link } from 'gatsby'
import { Shell, styles } from '../components/shell'

const NotFoundPage = () => {
  return (
    <Shell
      eyebrow="Error"
      title="404 · Page not found"
      meta={{
        left: 'The page you were looking for does not exist.',
        right: 'gatsby-playground',
      }}
    >
      <p style={styles.paragraphStyles}>
        Sorry, we couldn&apos;t find that route. It might have been moved, or
        it never existed.
      </p>

      <ul style={styles.listStyles}>
        <li>
          Double-check the URL in your browser.
        </li>
        <li>
          Or head back to the{' '}
          <Link to="/" style={{ color: '#e5e5e5', textDecoration: 'underline' }}>
            homepage
          </Link>{' '}
          to continue exploring the playground.
        </li>
      </ul>
    </Shell>
  )
}

export default NotFoundPage

export const Head = () => <title>404 · Not found</title>
