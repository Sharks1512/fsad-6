# Program 6 (version 2)

Deploy connectivity between React and Node application for Inventory Management system.

## File structure

```
InventoryManagement/
├── backend/
│   └── myinventory.js
└── frontend/
    └── src/
        ├── index.js
        └── to_inventory.js
```

## Commands

Terminal 1, the Node server on port 8000:

```
mkdir InventoryManagement
cd InventoryManagement
mkdir backend
cd backend
code myinventory.js
npm init -y
npm install express cors
node myinventory.js
```

Terminal 2, the React app on port 3000:

```
cd InventoryManagement
npx create-react-app frontend
cd frontend
npm install axios
```

Create `src/to_inventory.js` and replace `src/index.js` with the files from this repo, then:

```
npm start
```

Open http://localhost:3000
