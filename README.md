# Node Server Basics
-   everytime you make a change to a server, you must shut it down and restart it to instantiate changes.
-   `ctrl + c` to cancel/shut down server in terminal.
-   base server url: `http://localhost:< PORTNUMBER>/`

## Parts of a Server:

- `package.json` - contain meta data about your environment.
    -   in `package.json` - scripts = commands
- `node_modules` - folder that conatiners all DOWNLOADED libraries

# Step-by-Step: Building a basic Server

1.  create a `server.js` as your main server file. The heart of your server
    - this file MUST be located at the ROOT (same level as your package.json) of your server
2.  create your `package.json` - run in terminal: `npm init -y` <-auto answers yes to all questions and auto creates package.json
    - for the most part your should never change package.json
3.  To use modular JS EITHER:
    - change in package.json to `"type": "module"`
    - change all files and refereces to mjs

## HTTP Request (C.R.U.D.) Methods:
-   POST - CREATES New data in our db
-   GET - READS/GETS data
-   PUT/PATCH - Update data
-   DELETE - Delete data

## Anatomy of a Request:
`{headers: {metadata}, body: { user request data }}`

## Anatomy of a Response:
`{ statusCode: number, data: {data requested}, headers { metadata}}`