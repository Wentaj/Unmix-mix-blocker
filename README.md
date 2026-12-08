# Unmix-mix-blocker
Chrome addon that blocks youtube from making every music video a mix without disabling mixes completely

# YouTube UnMix

This Chrome extension prevents YouTube from automatically opening music videos in mixes while not affecting actual mixes

## What it does

- **Blocks automatic mix creation**: When you click on a regular music video, it prevents YouTube from adding mix parameters (`&start_radio=1{randomChars}`) to the URL
- **Preserves real mixes**: If you're actually viewing a mix playlist (identified by the "Mix" badge), it leaves the functionality intact
- **Works with navigation**: Handles both direct links and YouTube's single-page app navigation

## Installation

1. Download all the files (`manifest.json`, `content.js`) to a folder
2. Open Chrome or any chromium browser and go to `chrome://extensions/` in case of different browser it's usually `(BrowserName)://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the folder containing the extension files
5. The extension will be active immediately

## How it works

when clicking on video, script checkes if element was orginally a mix or video. It returns orginal form. 

## Files included

- `manifest.json` - Extension configuration
- `content.js` - Content script that ensures that videos stay videos without completely removing mixes.

## Technical details

The extension works by:
1. Detecting when YouTube tries to add mix parameters to video URLs
2. Checking if the page has link to mix
3. If link is not to mix playlist,it removes the mix parameters from the URL
4. Preserving the original video ID so the video still plays normally

This ensures that regular music videos play without being forced into a mix, while actual mix playlists continue to work as expected.
