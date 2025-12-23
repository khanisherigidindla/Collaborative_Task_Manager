<#
Simple helper to commit and push this repository to the remote GitHub repo.
Usage (PowerShell):
  1. Open PowerShell and run: `cd 'C:\Users\khani\Documents\Collaborative_Project'`
  2. Run this script: `./scripts/push.ps1`

This script will:
 - check for `git` installation
 - git init if needed
 - add all changes and commit
 - set branch to `main`
 - set remote origin to the repo URL below and push

Note: You will be prompted for credentials if using HTTPS; use a PAT as password.
#>

$RepoUrl = 'https://github.com/khanisherigidindla/Collaborative_Task_Manager.git'

Write-Host "Checking for git..."
try {
    git --version 2>$null | Out-Null
} catch {
    Write-Error "Git not found in PATH. Install Git from https://git-scm.com/download/win and re-run this script."
    exit 1
}

Set-Location -Path (Split-Path -Parent $MyInvocation.MyCommand.Definition)
Set-Location -Path ".."

if (-not (Test-Path -Path .git)) {
    Write-Host "Initializing git repository..."
    git init
}

Write-Host "Adding files..."
git add -A

Write-Host "Committing changes..."
try {
    git commit -m "chore: sync workspace" -q
} catch {
    Write-Host "No new changes to commit or commit failed; proceeding."
}

Write-Host "Setting branch to 'main'..."
git branch -M main 2>$null | Out-Null

Write-Host "Configuring remote origin to $RepoUrl"
try { git remote remove origin 2>$null } catch {}
git remote add origin $RepoUrl

Write-Host "Pushing to origin/main..."
try {
    git push -u origin main
    Write-Host "Push completed. Verify the repository on GitHub: $RepoUrl"
} catch {
    Write-Error "Push failed. If using HTTPS, ensure you provide credentials (use a GitHub PAT as password). To use SSH instead, set your remote to 'git@github.com:username/repo.git' after adding your SSH key to GitHub."
    exit 1
}
