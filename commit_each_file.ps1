$files = git status --porcelain | ForEach-Object { $_.Substring(3) }

foreach ($file in $files) {
    if (-not [string]::IsNullOrWhiteSpace($file)) {
        $cleanFile = $file -replace '"', ''
        
        Write-Host "Committing: $cleanFile"
        git add "`"$cleanFile`""
        git commit -m "Add $cleanFile"
    }
}

Write-Host "All files have been committed individually. Pushing to remote..."
# Ensure the branch name is main (or change to master if that's your default)
git branch -M main
git push -u origin main
