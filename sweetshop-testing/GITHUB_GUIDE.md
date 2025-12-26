# How to Upload This to GitHub (Complete Beginner Guide)

## What is GitHub?
It's like Google Drive but for code. Teachers can see your code by clicking a link.

## Step 1: Create a GitHub Account (if you don't have one)

1. Go to https://github.com
2. Click "Sign up" in the top right
3. Enter your email, create a password, choose a username
4. Verify your email

## Step 2: Create a New Repository (this is like creating a new folder)

1. Once logged in, click the **"+"** icon in the top right corner
2. Click **"New repository"**
3. Fill in:
   - **Repository name:** `sweetshop-testing`
   - **Description:** "Sweet Shop testing project for SE302"
   - **Important:** Select **"Public"** (not Private!)
   - **Don't check** "Add a README" (we already have one)
4. Click the green **"Create repository"** button

## Step 3: Upload Your Code

After creating the repository, GitHub will show you a page with instructions. Here's what to do:

### Option A: Using GitHub Desktop (EASIER - Recommended!)

1. Download GitHub Desktop: https://desktop.github.com/
2. Install and sign in with your GitHub account
3. Click "Add" → "Add existing repository"
4. Browse to your `sweetshop-testing` folder
5. Click "Publish repository"
6. Make sure "Keep this code private" is **unchecked**
7. Click "Publish repository"

Done! Your code is now on GitHub.

### Option B: Using Command Line (if you're comfortable with terminal)

Open terminal/command prompt in your `sweetshop-testing` folder and run these commands ONE BY ONE:

```bash
git init
```
(This starts git tracking)

```bash
git add .
```
(This adds all files)

```bash
git commit -m "Initial commit - Sweet Shop tests"
```
(This saves the files)

```bash
git branch -M main
```
(This renames the branch to 'main')

```bash
git remote add origin https://github.com/YOUR_USERNAME/sweetshop-testing.git
```
⚠️ **IMPORTANT:** Replace `YOUR_USERNAME` with your actual GitHub username!

Example: If your username is `tarikspahic`, the command would be:
```bash
git remote add origin https://github.com/tarikspahic/sweetshop-testing.git
```

```bash
git push -u origin main
```
(This uploads everything to GitHub)

If it asks for username and password:
- Username: your GitHub username
- Password: **NOT your GitHub password!** You need a "Personal Access Token" (see below)

## Getting a Personal Access Token (if needed)

If git asks for a password and your regular password doesn't work:

1. Go to GitHub.com
2. Click your profile picture → Settings
3. Scroll all the way down → Click "Developer settings"
4. Click "Personal access tokens" → "Tokens (classic)"
5. Click "Generate new token" → "Generate new token (classic)"
6. Give it a name like "Playwright Testing"
7. Check the box next to "repo" (this gives it permission to upload code)
8. Scroll down and click "Generate token"
9. **IMPORTANT:** Copy the token and save it somewhere! You can't see it again
10. Use this token as your password when git asks

## Step 4: Check if it worked

1. Go to https://github.com/YOUR_USERNAME/sweetshop-testing
2. You should see all your files!
3. The README.md should display nicely

## Step 5: Get the link for your PDF

Copy this URL:
```
https://github.com/YOUR_USERNAME/sweetshop-testing
```

Replace YOUR_USERNAME with your actual username!

This is the link you'll put in your PDF document.

## Common Problems & Solutions

**Problem:** "fatal: remote origin already exists"  
**Solution:** Run `git remote remove origin` then try the `git remote add` command again

**Problem:** "Permission denied"  
**Solution:** Use a Personal Access Token instead of your password (see above)

**Problem:** "Nothing happens when I run git commands"  
**Solution:** Make sure you're in the right folder. Run `ls` (Mac/Linux) or `dir` (Windows) and you should see your test files

**Problem:** "Repository is private!"  
**Solution:** Go to your repository on GitHub → Settings → Scroll down → Change visibility to Public

## Need Help?

If something doesn't work:
1. Take a screenshot of the error
2. Google the exact error message
3. Or ask someone who's used GitHub before

---

**Once you're done, your repository link will look like:**
`https://github.com/your-username/sweetshop-testing`

Put this link in your PDF where it says "[GitHub Repository Link]"
