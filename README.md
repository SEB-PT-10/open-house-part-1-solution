# Open House Part 1 Solution

_Part 1 of Open House covers cloning the auth template, creates a `Listing` model and enables full CRUD on that model **without** any relationship to the `User` model._

After cloning the repo, open a terminal in the project folder.

## 1. Install dependencies

```bash
npm install
```

## 2. Set up environment variables

Rename `.env.example`, to `.env` - it should already include these variables:

```env
MONGODB_URI=
SESSION_SECRET=
```

- **MONGODB_URI:** Add your own MongoDB connection URI.
- **SESSION_SECRET:** Run the following command to generate a random string:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated string and paste it after `SESSION_SECRET=`.

Doublecheck that `.env` and `node_modules` are in your `.gitignore` so your secrets are not uploaded to GitHub.

## **3. Create your own GitHub repository**

Remove the existing Git history:

```
rm -rf .git
```

Initialize a new Git repository and make your first commit:

```
git init
git add .
git commit -m "Initial commit"
```

Go to [GitHub](https://github.com/new) and create a new repository.

- Give your repository a name.
- Do not add a README, `.gitignore`, or license.
- Click **Create repository**.

### Scroll down to "Quick setup — if you’ve done this kind of thing before"

Navigate to **…or push an existing repository from the command line** and copy the 3 lines of code.  Paste this code into your terminal and run it.

<img width="697" height="657" alt="git-push-existing-repository" src="https://github.com/user-attachments/assets/e854e788-034d-4838-b999-6613d70cb076" />

Here the same code is printed, in case you're not able to see the above screenshot.  _Be sure to replace the URL with your own repository URL:_

```
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Refresh your GitHub repository page and confirm that your files have been uploaded and that your `.env` file and `node_modules` are **not** visible.
