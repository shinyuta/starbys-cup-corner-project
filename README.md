# Starby's Cup Corner

A site for buying and selling Starbucks cups with other collectors.

This project was created for project #2 in the U of MN fullstack coding bootcamp (summer-fall 2023). It uses Express, Handlebars, Sequelize and MySQL.

![Home page with a Sell a cup button, a search box and photos of cups for sale](images/home.webp)

## Features

### Search

Filter the cups by name, type or seller as you type.

![Searching for pumpkin shows 4 of 25 cups](images/search.webp)

### Cup details

Each cup has its price, type, size, seller and, for the sample cups, launch date.

![Pink pumpkin mug with its photo and details](images/cup.webp)

### Sell a cup

Sign up or log in to post a cup with a photo. You can remove your own cups at any time.

![Form for posting a cup, filled in](images/sell.webp)

![My cups page listing one seller's cups](images/my-cups.webp)

### Colors and dark mode

There are four colors and a dark mode, and your browser remembers what you pick. Dark mode follows your device until you press the Dark button.

![Home page in green, tangerine and blue, and in purple dark mode](images/colors.webp)

### Small screens

![Cups in two columns on a phone](images/mobile.webp)

## Installation

Needs [Node.js](https://nodejs.org) 18 or newer and [MySQL](https://dev.mysql.com/doc/refman/8.4/en/installing.html).

1. Install the packages:

   ```bash
   npm install
   ```

2. Create the database. This deletes any existing `starbucksCups_db` first:

   ```bash
   mysql -u root -p < db/schema.sql
   ```

3. Copy the settings file, then fill in your MySQL username and password:

   ```bash
   cp .env.example .env
   ```

4. Add the sample cups and users. This also resets the tables, so run it again if you have a database from an older version:

   ```bash
   npm run seed
   ```

5. Start the site:

   ```bash
   npm start
   ```

Then open http://localhost:3001. To log in as a sample user, see [`seeds/userSeedData.js`](seeds/userSeedData.js).

## Settings

| Variable | What it's for |
|---|---|
| `DB_NAME`, `DB_USER`, `DB_PASSWORD` | MySQL login |
| `DB_HOST`, `DB_PORT` | Only if MySQL isn't at `127.0.0.1:3306` |
| `JAWSDB_URL` | A full database address, used instead of the `DB_` settings |
| `SESSION_SECRET` | Signs login sessions. Required when `NODE_ENV` is `production` |
| `EMAIL_USERNAME`, `PASSWORD_USERNAME` | Gmail address and app password for the contact form. Without them, the form says nothing was sent |
| `PORT` | Defaults to `3001` |

Uploaded photos are saved in `public/images/uploads`. Hosts that reset their files, such as Heroku, will lose them on restart.

## Authors

- Yuta Kirihara - [@shinyuta](https://github.com/shinyuta)
- Alex Lara - [@psychorss](https://github.com/PsychoRSS)
- Alex Strunk - [@astrunk87](https://github.com/astrunk87)
- Gabe Velasquez - [@gabe-velasquez](https://github.com/Gabe-Velasquez)

## License

[MIT](LICENSE)

Starby's Cup Corner is not affiliated with or endorsed by Starbucks Corporation. All trademarks and logos are the property of their respective owners.
