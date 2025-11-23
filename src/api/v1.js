export default function handler(req, res) {
  res.status(200).json({
    message: 'Gatsby API v1 index',
    service: 'gatsby-playground',
    routes: {
      html: ['/', '/info', '/about', '/framework'],
      api: ['/api/status', '/api/v1'],
    },
  })
}
