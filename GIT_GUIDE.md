# 🔧 Git Version Control - Setup & Usage Guide

**Status:** ✅ Git Repository Initialized

---

## 📊 Repository Information

**Repository Location:** `d:\All Courses\PYTHON CODE\PROJECTSFILE\JLK Grocery`

**Initial Commit:**
- **Hash:** 444fbf3
- **Message:** Initial commit: JLK Grocery E-Commerce Platform v1.0.0
- **Files:** 210 files
- **Lines of Code:** 25,543 lines
- **Date:** May 24, 2026

**Git Configuration:**
```
User Name:  JLK Grocery Developer
Email:      dev@jlkgrocery.com
Branch:     main
```

---

## 🚀 Basic Git Commands

### Check Repository Status
```bash
cd "d:\All Courses\PYTHON CODE\PROJECTSFILE\JLK Grocery"
git status
```

### View Commit History
```bash
git log --oneline           # Brief history
git log --graph --oneline   # Visual tree
git log -p                  # Full details
```

### View Latest Commit
```bash
git show HEAD
```

---

## 📝 Making Changes & Committing

### Add & Commit Changes
```bash
# Add specific file
git add filename

# Add all changes
git add .

# Commit changes
git commit -m "Your commit message"

# Add and commit in one step (tracked files only)
git commit -am "Your commit message"
```

### View What Changed
```bash
# Changes not yet staged
git diff

# Changes staged but not committed
git diff --staged

# Changes in last commit
git diff HEAD~1 HEAD
```

---

## 🌿 Branch Management

### Create a New Branch
```bash
# Create and stay on current branch
git branch feature-name

# Create and switch to new branch
git checkout -b feature-name
# or (newer syntax)
git switch -c feature-name
```

### Switch Branches
```bash
git checkout branch-name
# or
git switch branch-name
```

### List Branches
```bash
git branch                 # Local branches
git branch -a             # All branches (local + remote)
git branch -v             # Show last commit on each branch
```

### Delete Branch
```bash
git branch -d branch-name          # Safe delete (merged only)
git branch -D branch-name          # Force delete
git branch -r -d origin/branch     # Delete remote tracking
```

---

## 🔀 Merging Changes

### Merge Another Branch
```bash
# Switch to target branch first
git checkout main

# Merge feature branch
git merge feature-name

# Merge with commit message
git merge feature-name -m "Merge feature: description"
```

### Resolve Merge Conflicts
```bash
# View conflicted files
git diff --name-only --diff-filter=U

# After resolving conflicts manually
git add resolved-file
git commit -m "Resolve merge conflicts"
```

---

## 📤 Remote Repository (GitHub, GitLab, etc.)

### Add Remote Repository
```bash
git remote add origin https://github.com/yourusername/jlk-grocery.git
```

### View Remotes
```bash
git remote              # List remotes
git remote -v         # Show URLs
git remote show origin # Show details
```

### Push to Remote
```bash
# Push current branch
git push origin branch-name

# Push all branches
git push origin --all

# Push with tracking (recommended first time)
git push -u origin branch-name

# Force push (be careful!)
git push origin branch-name --force
```

### Pull from Remote
```bash
# Fetch + merge
git pull origin branch-name

# Fetch only (no merge)
git fetch origin

# Rebase instead of merge
git pull origin branch-name --rebase
```

---

## 💾 Undoing Changes

### Undo Unstaged Changes
```bash
# Specific file
git restore filename
# or
git checkout filename

# All changes
git restore .
```

### Undo Staged Changes
```bash
# Unstage specific file
git restore --staged filename
# or
git reset filename

# Unstage all
git restore --staged .
```

### Undo Last Commit
```bash
# Keep changes (soft reset)
git reset --soft HEAD~1

# Discard changes (hard reset)
git reset --hard HEAD~1

# Mixed (default)
git reset HEAD~1
```

### Revert a Commit (safe, creates new commit)
```bash
git revert commit-hash
```

---

## 🏷️ Tags (Version Markers)

### Create a Tag
```bash
# Lightweight tag
git tag v1.0.0

# Annotated tag (with message)
git tag -a v1.0.0 -m "Release version 1.0.0"
```

### List Tags
```bash
git tag                    # All tags
git tag -l "v1.*"         # Filter by pattern
git show v1.0.0           # Show tag details
```

### Push Tags
```bash
# Single tag
git push origin v1.0.0

# All tags
git push origin --tags
```

---

## 📊 Viewing Project History

### View Statistics
```bash
# Lines added/removed by author
git shortlog -sne

# File change summary
git diff --stat HEAD~5 HEAD

# Who changed each line
git blame filename
```

### Search History
```bash
# Search for text in commits
git log -S "text-to-find"

# Search in commit messages
git log --grep="pattern"

# Search by author
git log --author="name"
```

---

## 🐛 Debugging

### Find Bug Introduction
```bash
git bisect start
git bisect bad HEAD        # Current commit is bad
git bisect good v1.0.0     # Old commit was good
# Test suggested commit, then: git bisect good/bad
git bisect reset           # End bisect
```

### Show What Changed Between Versions
```bash
git diff v1.0.0..v2.0.0
```

### See Branches Containing Commit
```bash
git branch -a --contains commit-hash
```

---

## 📋 .gitignore Rules

**Backend (.gitignore)** - Ignores:
- `venv/` - Virtual environment
- `*.pyc` - Compiled Python
- `__pycache__/` - Python cache
- `db.sqlite3` - Local database
- `.env` - Environment variables
- `staticfiles/` - Collected static files
- `media/` - Uploaded files
- `*.egg-info/` - Package info

**Frontend (.gitignore)** - Ignores:
- `node_modules/` - Dependencies
- `dist/` - Built files
- `.env*` - Environment files
- `*.log` - Log files
- `.DS_Store` - macOS files

**Root (.gitignore)** - Ignores:
- IDE files (.idea/, .vscode/)
- OS files (.DS_Store, Thumbs.db)
- Temporary files (*.tmp, *.bak)

---

## 🔐 Best Practices

### Commit Messages
```
✓ Good:   "Add user authentication with JWT and OTP"
✗ Bad:    "Fixed stuff"

✓ Good:   "Fix: Resolve CORS error in API requests"
✗ Bad:    "bug fix"

Format:   [Type]: Description
Types:    feat, fix, docs, style, refactor, perf, test, chore
```

### Commit Frequency
- Commit after completing a feature
- Commit after fixing a bug
- Don't commit broken code
- Keep commits focused on single changes

### Branch Strategy
```
main/master     → Production releases
develop/dev     → Development integration
feature/*       → New features (branch from develop)
bugfix/*        → Bug fixes (branch from develop)
hotfix/*        → Urgent fixes (branch from main)
```

---

## 📚 Useful Git Commands Summary

```bash
# Daily workflow
git status                              # Check status
git add .                              # Stage changes
git commit -m "message"                # Commit
git push origin branch-name            # Push to remote

# Branch work
git checkout -b feature-name           # Create feature branch
git merge feature-name                 # Merge feature
git branch -d feature-name             # Delete feature

# View history
git log --oneline                      # Recent commits
git log --graph --all --oneline        # Visual history
git diff HEAD~1                        # Compare with previous

# Undo mistakes
git restore filename                   # Undo file changes
git reset HEAD~1                       # Undo last commit
git revert commit-hash                 # Revert specific commit
```

---

## 🚀 GitHub Workflow (Optional)

### Push to GitHub for First Time
```bash
# Create repository on GitHub.com
# Then:
git remote add origin https://github.com/username/jlk-grocery.git
git branch -M main
git push -u origin main
```

### Create Pull Request (PR)
```bash
# Create feature branch
git checkout -b feature-name

# Make changes and commit
git commit -m "feat: add new feature"

# Push branch
git push origin feature-name

# Create PR on GitHub.com
```

---

## 📖 Project Statistics

**Current Repository:**
- **Total Files:** 210
- **Total Commits:** 1
- **Lines of Code:** 25,543
- **Backend Files:** 60+
- **Frontend Files:** 95+
- **Documentation Files:** 8

---

## ✅ Next Steps

1. **Make Changes** - Edit files in backend or frontend
2. **Check Status** - `git status`
3. **Stage Changes** - `git add .`
4. **Commit** - `git commit -m "Your message"`
5. **View History** - `git log --oneline`
6. **(Optional) Push to GitHub** - `git push origin main`

---

## 🔗 Useful Resources

- Git Documentation: https://git-scm.com/doc
- GitHub Guides: https://guides.github.com
- Git Cheat Sheet: https://github.github.com/training-kit/
- Interactive Git Learning: https://learngitbranching.js.org

---

## 🎉 You're Ready!

Your JLK Grocery project is now under version control with Git.

**Start making changes and committing them!** 🚀

```bash
cd "d:\All Courses\PYTHON CODE\PROJECTSFILE\JLK Grocery"
git status
```

---

**Last Updated:** May 24, 2026  
**Repository:** JLK Grocery E-Commerce Platform  
**Status:** ✅ Version Control Initialized
