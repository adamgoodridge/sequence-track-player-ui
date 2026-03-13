import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export const ProxyHandler: React.FC = () => {
  const location = useLocation()
  const [content, setContent] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProxiedContent = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Construct the proxy URL
        const proxyUrl = `https://localhost:8447${location.pathname}${location.search}`
        
        const response = await fetch(proxyUrl, {
          method: 'GET',
          headers: {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.5',
            'Accept-Encoding': 'gzip, deflate',
            'DNT': '1',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1',
          },
        })

        if (response.ok) {
          const html = await response.text()
          setContent(html)
        } else {
          setError(`Failed to load content from localhost:84 (${response.status})`)
        }
      } catch (err) {
        setError(`Network error: ${err instanceof Error ? err.message : 'Unknown error'}`)
      } finally {
        setLoading(false)
      }
    }

    fetchProxiedContent()
  }, [location.pathname, location.search])

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>Loading content from localhost:84...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
        <h2>Proxy Error</h2>
        <p>{error}</p>
        <p>Attempted to load: <code>http://localhost:84{location.pathname}{location.search}</code></p>
      </div>
    )
  }

  return (
    <div 
      style={{ width: '100%', height: '100%' }}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  )
}