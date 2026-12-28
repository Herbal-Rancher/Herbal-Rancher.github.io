# Herbal Rancher v1.8.4 Installation

This update is for the existing Herbal Rancher site with the v1.8 portfolio layout and guided learning installed. It includes the simplified Network+ index and the v1.8.3 duplicate removal. The platform version changes to 1.8.4. The Network+ Practice Center stays at RC6.1.

Extract the ZIP outside your repository. Save any local edits to the Network+ index and its include before installing. Choose one method.

## Windows Installation

Open PowerShell in your repository root. Adjust the extracted folder path as needed. The first command previews the affected files. The second applies the update and prints the temporary backup location.

```powershell
py -3 "$HOME\Downloads\HERBAL-RANCHER-v1.8.4-INSTALL\install.py" .
py -3 "$HOME\Downloads\HERBAL-RANCHER-v1.8.4-INSTALL\install.py" . --apply
```

## Manual Installation Without Python

1. Copy the contents of the extracted `files` folder into your repository root. Merge the existing folders and replace the two matching files.
2. In your existing `_config.yml`, replace the platform version line with the following value. Keep all other settings.

```yaml
hr_platform_version: "1.8.4"
```

## Check the Update

Stop Jekyll with Ctrl+C and restart it with `bundle exec jekyll serve`. Open [Network+ Portfolio](http://localhost:4000/network-portfolio/). Check that Guides & Other Coursework expands and that one Explore Guided Learning Paths button appears below it. The button opens the full directory at the Network+ section. Check the footer and Site Help for Platform v1.8.4.

## Commit the Update

```powershell
git diff -- _config.yml network-portfolio/index.markdown _includes/hr-network-work.html
git add -- _config.yml network-portfolio/index.markdown _includes/hr-network-work.html
git commit -m "chore: Herbal Rancher v1.8.4 — Update Platform Version and Simplify Network+ Navigation"
```

To roll back, restore the previous files from the backup or version control. Remove the include if it was newly added. Restart Jekyll.
