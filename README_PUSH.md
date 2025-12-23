# Push instructions

Run these steps locally on your Windows machine from the project root: `C:\Users\khani\Documents\Collaborative_Project`

1) Verify Git is installed:

```powershell
git --version
```

2) (Optional) Create or review `.gitignore` (already added).

3) Use the provided PowerShell helper to commit and push:

```powershell
cd 'C:\Users\khani\Documents\Collaborative_Project'
./scripts/push.ps1
```

4) Authentication notes:
- HTTPS: Use a GitHub Personal Access Token (PAT) when prompted for a password.
- SSH: Generate an SSH key (`ssh-keygen -t ed25519`) and add the public key to GitHub, then update remote to `git@github.com:khanisherigidindla/Collaborative_Task_Manager.git`.

If push fails, copy the error and share it with me and I will help troubleshoot.
