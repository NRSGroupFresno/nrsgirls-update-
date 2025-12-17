# Getoff.it Chrome Extension

> **Just getoff.it™** - A satirical Lovense controller for Chrome

## Overview

Getoff.it is a Chrome extension that provides a beautiful, user-friendly interface for controlling Lovense Bluetooth devices. Built with satirical branding and a focus on privacy.

## Features

- **Connect** - Pair with Lovense toys via Web Bluetooth
- **Control** - Adjust intensity (Off/Low/Med/High)
- **Patterns** - Pulse, Wave, and Surge vibration patterns
- **Privacy** - All data stays local, nothing transmitted externally
- **Age Verification** - 18+ confirmation gate

## Installation

### From Chrome Web Store (Coming Soon)
1. Visit the Chrome Web Store
2. Search for "Getoff.it"
3. Click "Add to Chrome"

### Manual Installation (Development)
1. Clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked"
5. Select the `getoff-chrome-extension` folder

## Usage

1. Click the Getoff.it icon in your Chrome toolbar
2. Confirm you are 18+ on first use
3. Click "Connect Device" to pair your Lovense toy
4. Use intensity buttons or patterns to control

## File Structure

```
getoff-chrome-extension/
├── manifest.json           # Chrome extension manifest v3
├── popup/
│   ├── popup.html         # Extension popup UI
│   ├── popup.css          # Styles
│   └── popup.js           # Popup logic
├── scripts/
│   └── background.js      # Service worker for Bluetooth
├── icons/
│   ├── icon16.png         # Toolbar icon
│   ├── icon48.png         # Extensions page
│   └── icon128.png        # Chrome Web Store
└── legal/
    ├── PRIVACY_POLICY.md
    ├── TERMS_OF_SERVICE.md
    ├── AGE_VERIFICATION.md
    └── PARODY_DISCLAIMER.md
```

## Requirements

- Chrome 100 or later
- Bluetooth-enabled device
- Compatible Lovense toy

## Permissions

| Permission | Purpose |
|------------|---------|
| `bluetooth` | Connect to Lovense devices |
| `storage` | Save preferences locally |

## Legal

- **Age Restriction**: 18+ only
- **Brand**: Satirical/parody (see PARODY_DISCLAIMER.md)
- **Privacy**: No data collection (see PRIVACY_POLICY.md)

## Development

### Building Icons
```bash
# Create icons from SVG (if using SVG source)
# Or use any image editor to create 16x16, 48x48, 128x128 PNGs
```

### Testing
1. Load unpacked extension in Chrome
2. Enable Bluetooth on your device
3. Have a Lovense toy in pairing mode
4. Click Connect in the popup

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Bluetooth not found" | Enable Bluetooth in system settings |
| "No device selected" | Put Lovense in pairing mode, try again |
| "Connection failed" | Restart Bluetooth, refresh extension |

## Contributing

This is a private project. Contact the team for contribution guidelines.

## License

Proprietary - All rights reserved.

---

**Getoff.it** - *Just getoff.it™*

*A parody brand. See legal disclaimers for details.*
