// callback functions will be written here
const testingController = (req, res) => {
    res.status(200).send('<h1> Welcome to ToDo app server </h1>')
}

module.exports = { testingController }
