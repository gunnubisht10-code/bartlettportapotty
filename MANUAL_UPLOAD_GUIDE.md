# 🚨 MANUAL UPLOAD GUIDE - FIX VERCEL DEPLOYMENT

## The Problem

Your GitHub repository at `github.com/gunnubisht10-code/bartlettportapotty.com` is **missing the `src/` folder**.

This is why Vercel shows:
```
WARNING: Missing pages directory: src/pages
0 page(s) built
```

## The Solution

You need to get your files from Claude Code workspace to GitHub.

---

## Method 1: Direct GitHub Upload (EASIEST)

### Step 1: Download Your Project Files

If you're using Claude Code in a browser:
1. Look for a download/export option
2. Download the entire project folder
3. Extract the ZIP file

### Step 2: Upload to GitHub

1. Go to: https://github.com/gunnubisht10-code/bartlettportapotty.com

2. Delete the existing repository contents (if any):
   - Click on each file/folder
   - Click the trash icon
   - Commit the deletion

3. Upload ALL your project files:
   - Click "Add file" → "Upload files"
   - Drag these folders into the upload area:
     - `src/` (MOST IMPORTANT)
     - `public/`
     - `dist/` (optional, will be rebuilt)
   - Also upload these files:
     - `package.json`
     - `package-lock.json`
     - `astro.config.mjs`
     - `tsconfig.json`
     - `vercel.json`
     - `.gitignore`
     - `.vercelignore`
     - `README.md`

4. Write commit message: "Add complete website source code"

5. Click "Commit changes"

### Step 3: Verify Upload

Go to your repo and verify you see:
```
bartlettportapotty.com/
├── src/           ← YOU MUST SEE THIS
│   ├── pages/     ← AND THIS
│   ├── components/
│   ├── layouts/
│   └── styles/
├── public/
├── package.json
├── astro.config.mjs
└── vercel.json
```

Click into `src/pages/` - you should see about 12 .astro files.

---

## Method 2: Using Git Command Line

If you have access to a local copy of your files:

```bash
# Navigate to your project folder
cd /path/to/bartlettportapotty

# Initialize git (if needed)
git init

# Add remote (if needed)
git remote add origin https://github.com/gunnubisht10-code/bartlettportapotty.com.git

# Add all files
git add .

# Check what will be committed
git status

# YOU MUST SEE:
#   new file:   src/pages/index.astro
#   new file:   src/pages/about.astro
#   new file:   src/components/Header.astro
#   ... and many more

# If you DON'T see src/pages files, you're in the wrong directory!

# Commit
git commit -m "Add complete website source code"

# Push (use --force to replace what's there)
git push origin main --force
```

---

## Method 3: GitHub Desktop (User-Friendly)

1. Download GitHub Desktop: https://desktop.github.com/

2. Open GitHub Desktop

3. File → Add Local Repository

4. Browse to your project folder

5. If it says "not a git repository", click "Create repository"

6. You should see all your files listed

7. Write commit message: "Add complete website source"

8. Click "Commit to main"

9. Click "Push origin" (top right)

---

## How to Know It Worked

### Check GitHub:
1. Visit: https://github.com/gunnubisht10-code/bartlettportapotty.com
2. You MUST see `src` folder
3. Click src/ → You MUST see `pages` folder
4. Click pages/ → You MUST see .astro files

### Check Vercel:
After GitHub is updated, Vercel will automatically redeploy.

The build log should show:
```
✓ 64 page(s) built in ~5s
✓ Build Complete
```

Instead of:
```
WARNING: Missing pages directory
0 page(s) built
```

---

## Still Having Issues?

### Issue: "I can't find my project files"

Your files are in Claude Code's workspace. You need to:
1. Find where Claude Code stores files
2. Or recreate the project locally
3. Or ask Claude Code to help export the files

### Issue: "Git says repository not found"

Make sure the repository exists at:
https://github.com/gunnubisht10-code/bartlettportapotty.com

If not, create it first on GitHub.

### Issue: "I uploaded but still getting errors"

1. Check you uploaded the `src` folder (not just its contents)
2. Make sure `src/pages/` exists in GitHub
3. Clear Vercel cache and redeploy
4. Check file permissions

---

## Required Folder Structure

Your GitHub repo MUST look like this:

```
bartlettportapotty.com/
│
├── src/                          ← REQUIRED
│   ├── components/               ← REQUIRED
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── MobileCTA.astro
│   │   ├── Schema.astro
│   │   └── SEO.astro
│   │
│   ├── layouts/                  ← REQUIRED
│   │   └── Layout.astro
│   │
│   ├── pages/                    ← REQUIRED - THIS IS MISSING!
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── services/
│   │   ├── service-areas/
│   │   └── local-guide/
│   │
│   └── styles/                   ← REQUIRED
│       └── global.css
│
├── public/                       ← REQUIRED
│   ├── favicon.svg
│   └── robots.txt
│
├── package.json                  ← REQUIRED
├── package-lock.json             ← REQUIRED
├── astro.config.mjs              ← REQUIRED
├── tsconfig.json                 ← REQUIRED
├── vercel.json                   ← REQUIRED
├── .gitignore                    ← REQUIRED
└── .vercelignore                 ← REQUIRED
```

---

## Summary

**Problem:** GitHub doesn't have your `src/pages/` folder
**Solution:** Upload the entire project to GitHub
**Verification:** Check GitHub shows `src/pages/` folder
**Result:** Vercel will automatically rebuild and deploy successfully

Once you see the `src/` folder in GitHub, your deployment will work!
