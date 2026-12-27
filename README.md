<p align="center">
  <img src="assets/banner.png" alt="TURBO" width="640">
</p>

<p align="center">
  <img src="assets/made-with-ai-badge@2x.png" alt="Made with Artificial Intelligence" height="120">
</p>

<p align="center">
  <a href="https://www.patreon.com/SeniorWilcox"><img src="assets/SeniorWilcox_Patreon.png" alt="Patreon: @SeniorWilcox" height="170"></a>
  &nbsp;&nbsp;
  <a href="https://x.com/SeniorWilcox"><img src="assets/SeniorWilcox_X.png" alt="X: @SeniorWilcox" height="170"></a>
</p>

<p align="center">
  <strong>A calm desktop app for watching official live TV streams.</strong><br>
  Large text, high contrast, no autoplay, no recommendations.
</p>

<p align="center">
  <img alt="Status: alpha" src="https://img.shields.io/badge/status-alpha-8b5cf6">
  <img alt="License: PolyForm Noncommercial 1.0.0" src="https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-lightgrey">
  <img alt="Platforms: Windows and Linux" src="https://img.shields.io/badge/platforms-Windows%20%7C%20Linux-333333">
</p>

> **Alpha.** Features may change, break or disappear. Please report problems, see [Feedback](#feedback).

---

## Why TURBO

- **Calm.** Nothing starts by itself. No autoplay, no recommendations, no pop-ups.
- **Readable.** Large text, high contrast, keyboard navigation, a visible focus ring and a reduced-motion setting.
- **Yours.** Channels are small text files you choose to add. Nothing is collected from you.

## Features

- Live playback of HLS streams with a player that has a seek bar, a "Live" button, volume and full screen.
- Channels added with `.turbotv` files (one channel per file), with a preview before anything is added.
- A **Store** with channels from providers. Each provider is marked **Official** or **Community**.
- Accent colours (purple, blue, orange, red, green), text sizes and a switch for background animation.
- **Power saving mode** for weaker computers: smaller buffer, video up to 720p and no animated background.
- Interface languages: English, Русский, Español, Português, Français, Türkçe and हिन्दी.
- Update check with signed updates on Windows and a link to the new release on Linux.

## System requirements

| | Minimum |
| --- | --- |
| Processor | 64-bit (x64) |
| Memory (RAM) | 4 GB |
| Operating system | Windows 10 or 11 (64-bit), or a 64-bit Linux distribution with WebKitGTK 4.1 (for example Linux Mint 21 or 22, Ubuntu 22.04 or newer) |
| Storage | About 300 MB free space (see the size on each release page) |
| Internet | Needed for live channels, the Store and update checks |

Virtual machines can play slowly. For the best experience use a real computer, and turn on **Power saving mode** on older ones.

## Installation

Download the latest release from the [Releases page](https://github.com/SeniorWilcox/turbo/releases).

- **Windows:** run the `.exe` installer. Windows SmartScreen may warn that the installer is not signed. Choose *More info*, then *Run anyway*, and compare the SHA-256 checksum listed in the release notes.
- **Linux:** install the `.deb` package with `sudo apt install ./TURBO_*.deb`, then start TURBO from the menu.

Updates on Windows are installed from inside the app (*About → Install update*). On Linux, the app opens the release page so you can download the new `.deb`.

## Adding channels

1. Open **Home** and choose **Import channel**, or drag a `.turbotv` file into the window.
2. Check the preview: provider, stream address, license and whether the file is signed.
3. Choose **Add**. Nothing starts playing by itself.

The file format is described in [docs/turbotv-format.md](docs/turbotv-format.md). To make your own channel file, follow [docs/creating-a-channel.md](docs/creating-a-channel.md).

Providers who want their channels in the Store can read [docs/providers.md](docs/providers.md).

## Privacy

- TURBO has **no accounts**. Your settings and channel list are stored only on your device.
- The Store and the update check contact servers on the internet. Those servers can see your IP address, as with any website.
- TURBO does not collect analytics or send your channels anywhere.

## Known issues

- **Linux in virtual machines:** the picture can freeze while the sound keeps playing. TURBO now uses a safer display mode on Linux, and shows a message if the picture still stops. Real hardware is the best test.
- **Windows warnings:** the installer is not yet code-signed, so SmartScreen may warn.
- **Some stream addresses change** when a broadcast restarts. If a channel stops working, check the stream address in the channel file.
- **Packs (`.turbopack`)** are not supported yet.

## Feedback

Found a bug or have a question? Write on X: [@SeniorWilcox](https://x.com/SeniorWilcox). For bugs it is also helpful to open an issue here on GitHub with your system, the version and the exact message.

Please do not report problems with the content of a channel here. Contact the channel's provider instead, using the contact in the channel file.

## Building from source

The desktop app is built with [Tauri 2](https://v2.tauri.app/). The steps are in [docs/building.md](docs/building.md). Releases are built automatically on GitHub.

## Documentation

- [Channel file format (`.turbotv`)](docs/turbotv-format.md)
- [Creating a channel file](docs/creating-a-channel.md)
- [Providers: rules and process](docs/providers.md)
- [Building the app](docs/building.md)
- [Publishing a release](docs/releasing.md)
- [Signed updates](docs/updates-setup.md)
- [Security policy](SECURITY.md)

## Roadmap

- [ ] Stable playback on Linux (a fallback player)
- [ ] Integrity check of program files at launch
- [ ] Channel packs (`.turbopack`)
- [ ] Code signing for Windows and Linux packages
- [ ] Mac version
- [ ] Beta testing with volunteers

## License

The source code is available under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) (see [LICENSE](LICENSE)). You may use, study and modify it for personal and other noncommercial purposes. Commercial use needs separate permission from the author.

This is **source-available** software, not open source in the sense of the Open Source Definition.

The TURBO name and logo are not covered by this license. All rights reserved.

<p align="center">
  <strong>TURBO by SeniorWilcox</strong><br>
  Copyright © 2026 SeniorWilcox. Source-available under the
  <a href="https://polyformproject.org/licenses/noncommercial/1.0.0">PolyForm Noncommercial License 1.0.0</a>.<br>
  The TURBO name and logo are not covered by this license.
</p>

<p align="center">
  <img src="assets/made-with-ai-badge@2x.png" alt="Made with Artificial Intelligence" height="48">
</p>
