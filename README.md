# Safari Scroll Fix for NotebookLM

Safari Web Extension that patches NotebookLM chat scrolling to prevent jump-to-top behavior during streaming output.

## Clone

```bash
git clone git@github.com:dunca/Safari-scroll-fix-for-NotebookLM.git
cd Safari-scroll-fix-for-NotebookLM
```
## Install in Safari (local development)

### 1. Convert to Safari/Xcode project

Run from repository root:

```bash
xcrun safari-web-extension-converter . --project-location . --app-name "NotebookLM Scroll Fix" --bundle-identifier "com.example.notebooklmscrollfix"
```

If the converter says the project already exists, skip this step and use the existing project folder.

### 2. Open in Xcode

```bash
open ./NotebookLM-Scroll-Fix/NotebookLM-Scroll-Fix.xcodeproj
```

### 3. Configure signing

In Xcode:

- Select target `NotebookLM Scroll Fix (macOS)`
- Open `Signing & Capabilities`
- Choose your Team
- Keep or change Bundle Identifier as needed

### 4. Build and run

In Xcode:

- Select scheme `NotebookLM Scroll Fix (macOS)`
- Select destination `My Mac`
- `Product > Run`

### 5. Enable in Safari

- Open `Safari > Settings > Extensions`
- Enable `NotebookLM Scroll Fix`
- Allow access to `notebooklm.google.com`

For local unsigned builds:

- Enable `Safari > Settings > Advanced > Show Develop menu in menu bar`
- In Safari's Develop tab, allow unsigned extensions

## Update workflow

After changing `content.js` or `manifest.json`:

1. Build again from Xcode.
2. In Safari, disable/re-enable the extension (or quit/reopen Safari).
3. Reload NotebookLM tab.
