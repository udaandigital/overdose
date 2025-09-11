# 1. Initialize Git (if not already done)
git init

# 2. Add your GitHub repo as remote
git remote add origin https://github.com/AbhijeetRaj646/full_website_protein_with_deployment.git

# 3. Check remote added correctly
git remote -v

# 4. Stage all project files
git add .

# 5. Commit changes
git commit -m "Initial commit with project code"

# 6. Rename branch to main (GitHub uses main by default)
git branch -M main

# 7. Push code to GitHub
git push -u origin main
