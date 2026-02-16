import { useState, useEffect } from 'react'
import axios from 'axios'
import './AboutUs.css'

/**
 * A React component that displays the About Us page.
 * Content is fetched from the back-end API as JSON.
 * @param {*} param0 an object holding any props passed to this component from its parent component
 * @returns The contents of this component, in JSX form.
 */
const AboutUs = props => {
  const [aboutData, setAboutData] = useState(null)
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_SERVER_HOSTNAME}/about`)
      .then(response => {
        setAboutData(response.data)
      })
      .catch(err => {
        const errMsg = JSON.stringify(err, null, 2)
        setError(errMsg)
      })
      .finally(() => {
        setLoaded(true)
      })
  }, [])

  return (
    <>
      <h1>About Us</h1>
      {error && <p className="AboutUs-error">{error}</p>}
      {!loaded && <p>Loading...</p>}
      {loaded && aboutData && (
        <section className="AboutUs-content">
          <img
            src={aboutData.image}
            alt={aboutData.name}
            className="AboutUs-photo"
          />
          <h2>{aboutData.name}</h2>
          {aboutData.paragraphs.map((paragraph, index) => (
            <p key={index} className="AboutUs-paragraph">
              {paragraph}
            </p>
          ))}
        </section>
      )}
    </>
  )
}

export default AboutUs
