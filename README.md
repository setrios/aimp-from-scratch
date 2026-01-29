# AI Prompt Marketplace 
![alt text](screenshots/image.png)
![alt text](screenshots/image-1.png)

A simple marketplace for buying and selling AI prompts with adaptive design. Features include a searchable catalog, shopping cart, and user accounts.

## Prerequisites
- Node.js installed (tested on v24.10.0)

## Installation
**Install dependencies**:
```bash
npm install
```

## Setup & Running
**Compile SCSS to CSS** (Required for styling):
```bash
npm run build:css
```

**Start the JSON Server** (Mock Database):
Open a new terminal and run:
```bash
npm run db:start
```
*Note: This runs on port 3001.*

**Start the Application**:
In a separate terminal run:
```bash
npm start
```

**Access the App**:
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Pages
- home
- catalog
- detail view
- cart 
- login
- sign up
- sell prompt

### Used libraries/resources
- express - for simle routing and library usage
- ejs
- sass - for styling
- json-server - for mock database
- axios - for http requests
- schema.org
- i18n with data-attrs - changing language in site's footer (intended to reset the language on page reload)

