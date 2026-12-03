const express = require('express')
const app = express()
const logger = require('morgan')

const connectToMongoDB = require('./database/connectToMongoDB')

app.use(express.json())
app.use(logger('dev'))

const usersRouter = require("./routes/usersRouter");
app.use("/api/v1/users", usersRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`)
  connectToMongoDB()
})

/* 
git notes
Setting up a new Remote Git Repository:
1. First, create a new repository on GitHub

2. Inside your local project, run the following commands:
    git init - set up your local project as a git project
    git add . - begin tracking our files to be committed (staging your changes)
    git commit -m "Your message" - creating a snapshot of your currently staged changes to put on github
    git remote add origin your_github_repo_link - tell git to connect to your local repository to the remote repository you created on github
    git push -u origin master/main - get your committed changes from your local repository to your remote repository on github

3. For all future changes, you only need the following commands:
    git add .
    git commit -m "Your message"
    git push
*/