export default function handler(req, res) {
  res.status(200).json({
    status: 'ok',
    service: 'gatsby-playground',
    runtime: 'node',
    framework: 'gatsby',
    timestamp: new Date().toISOString(),
  })
}
