# To-Do List App

ToDo list for saving organized lists of items or tasks. Create new lists with the Add New List button. You can then open a list and add entries to it the same way. Clicking an entry toggles whether it's completed. Lists and entries can be renamed with the pencil icon and deleted with the red X. Deleting a list also deletes all of its entries.

## Running it

You need Node and a local MongoDB running. Install the modules and run `npm run dev` in both the entry-api and Todo-List-App folders, then go to http://localhost:5173/.

## Routes

All routes are under /api.

```
GET     /api/lists              get all lists
POST    /api/lists              create a list
PUT     /api/lists/:id          rename a list and update its entries
DELETE  /api/lists/:id/:name    delete a list and its entries
GET     /api/entries/:owner     get the entries of a list
POST    /api/entries            create an entry
PUT     /api/entries/:id        rename an entry or toggle completed
DELETE  /api/entries/:id        delete an entry
```

## Address bar lists

A bug that's actually a feature: you can type a list name into the address bar, and if the list doesn't exist you get an empty list you can add entries to. The entries won't create the list, so they're saved under a hidden list. If you create a list with the same name later, the hidden entries show up in it.