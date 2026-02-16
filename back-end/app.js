require('dotenv').config({ silent: true }) // load environmental variables from a hidden file named .env
const express = require('express') // CommonJS import style!
const morgan = require('morgan') // middleware for nice logging of incoming HTTP requests
const cors = require('cors') // middleware for enabling CORS (Cross-Origin Resource Sharing) requests.
const mongoose = require('mongoose')

const app = express() // instantiate an Express object
app.use(morgan('dev', { skip: (req, res) => process.env.NODE_ENV === 'test' })) // log all incoming requests, except when in unit test mode.  morgan has a few logging default styles - dev is a nice concise color-coded style
app.use(cors()) // allow cross-origin resource sharing

// use express's builtin body-parser middleware to parse any data included in a request
app.use(express.json()) // decode JSON-formatted incoming POST data
app.use(express.urlencoded({ extended: true })) // decode url-encoded incoming POST data

// serve static files (e.g. images) from the back-end directory
const path = require('path')
app.use('/static', express.static(path.join(__dirname)))

// connect to database
mongoose
  .connect(`${process.env.DB_CONNECTION_STRING}`)
  .then(data => console.log(`Connected to MongoDB`))
  .catch(err => console.error(`Failed to connect to MongoDB: ${err}`))

// load the dataabase models we want to deal with
const { Message } = require('./models/Message')
const { User } = require('./models/User')

// a route to handle fetching all messages
app.get('/messages', async (req, res) => {
  // load all messages from database
  try {
    const messages = await Message.find({})
    res.json({
      messages: messages,
      status: 'all good',
    })
  } catch (err) {
    console.error(err)
    res.status(400).json({
      error: err,
      status: 'failed to retrieve messages from the database',
    })
  }
})

// a route to handle fetching a single message by its id
app.get('/messages/:messageId', async (req, res) => {
  // load all messages from database
  try {
    const messages = await Message.find({ _id: req.params.messageId })
    res.json({
      messages: messages,
      status: 'all good',
    })
  } catch (err) {
    console.error(err)
    res.status(400).json({
      error: err,
      status: 'failed to retrieve messages from the database',
    })
  }
})
// a route to handle logging out users
app.post('/messages/save', async (req, res) => {
  // try to save the message to the database
  try {
    const message = await Message.create({
      name: req.body.name,
      message: req.body.message,
    })
    return res.json({
      message: message, // return the message we just saved
      status: 'all good',
    })
  } catch (err) {
    console.error(err)
    return res.status(400).json({
      error: err,
      status: 'failed to save the message to the database',
    })
  }
})

// a route to handle fetching about us data
app.get('/about', (req, res) => {
  res.json({
    name: 'Khushboo Agrawal',
    image: `http://localhost:${process.env.PORT || 5002}/static/khushboo.jpg`,
    paragraphs: [
      'My name is Khushboo Agrawal, and I am an Indian international student studying in the United States. I moved here about four years ago to pursue my undergraduate degree in Business, Technology, and Entrepreneurship, and that experience has shaped the way I think about both my future and the world around me. Moving countries at a young age pushed me to become independent quickly, but it also gave me the chance to explore opportunities that I might not have been exposed to otherwise. Over time, the process of adjusting to a new culture, a new academic system, and a new environment helped me become more adaptable, open-minded, and confident in myself.',
      'Through the courses required for my major, I unexpectedly discovered a strong interest in computer science. What started as curiosity quickly became something more serious, because I realized I genuinely enjoyed the problem-solving aspect of coding and the satisfaction of building something from scratch. Eventually, I decided to declare a second major in Computer Science, which reflects the balance I naturally gravitate toward: I enjoy both the strategic thinking of business and the technical depth of technology. I like learning things that feel practical and challenging, and I find myself drawn to projects where I can combine creativity with logic.',
      'Outside of academics, I have a few hobbies that reflect my personality. One of them is fixing up old PCs, which I find surprisingly relaxing. There is something satisfying about taking something outdated or broken and making it functional again, especially when it requires patience, troubleshooting, and attention to detail. I also enjoy ice skating, which gives me a completely different kind of focus—one that is physical, disciplined, and freeing at the same time. More recently, I have started exploring painting, which has become a creative outlet for me and a way to slow down. Painting allows me to express myself in a way that is less structured than school or coding, and it has helped me appreciate creativity in a new way.',
      'Overall, I would describe myself as someone who is constantly evolving and exploring. Whether it is through learning new technical skills, experimenting with creative hobbies, or adapting to life in a new country, I enjoy pushing myself beyond what feels familiar. I am someone who likes to stay curious, try new things, and build a life that reflects both ambition and personal growth.'
    ],
    status: 'all good',
  })
})

// export the express app we created to make it available to other modules
module.exports = app // CommonJS export style!
