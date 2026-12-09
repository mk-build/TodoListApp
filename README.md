# To-Do List App

A to-do list app with multiple lists, built with React, Express and MongoDB.

## Features

- Create lists with the **Add new List** button.
- Open a list and add entries to it the same way.
- Click an entry to mark it completed or not completed.
- Rename lists and entries with the pencil icon.
- Delete lists and entries with the red X. Deleting a list also deletes all of its entries.

## Requirements

- Node.js
- MongoDB running locally

## Running the app

Install the modules and start the dev server in both folders, each in its own terminal.

In the `entry-api` folder:

```bash
npm install
npm run dev
```

In the `Todo-List-App` folder:

```bash
npm install
npm run dev
```

Then open <http://localhost:5173/>.

## A bug that's actually a feature

You can type a list name straight into the address bar. If the list doesn't exist, you get an empty list you can add entries to.

Entries added this way don't create the list itself. They are saved under a hidden list instead. If you later create a list with the same name, the hidden entries show up in it.