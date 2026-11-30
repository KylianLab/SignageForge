# Roadmap

Signage Forge is an early MVP. The core loop works: **pair a screen → upload
media → build a playlist → play it in a loop, even offline**, with local, LDAP
and Microsoft 365 sign-in.

This list is ordered by priority, not by date. Items move up when someone
needs them; open an issue to discuss one.

## Before a first release

Things that exist in the code but have not been checked against real systems
yet.

- [x] Fresh production install from a clean checkout: web installer, sign-in,
      pairing, media, playlist, player and `signageforge:upgrade`, served by the
      Symfony local server
- [ ] Sign in with Microsoft 365 against a real Entra ID tenant
- [x] Sign in against a real LDAP directory (public OpenLDAP test server)
- [ ] Sign in against Active Directory
- [x] Run the migrations and the test suite on real MariaDB 11.2 and MySQL 8.2 servers
- [ ] Same on a real PostgreSQL server
- [ ] Build and run the `Containerfile` with Podman
- [ ] Run a real Mercure hub behind Apache and nginx
- [x] Play videos and survive a network outage, including a restart, in a desktop browser
- [ ] Same on real kiosk devices (Raspberry Pi,
      Android TV)

## Installation and updates

- [x] **Web installer.** First-run setup in the browser: database with a
      connection test, public URL, real-time mode, first admin. Protected by a
      one-time setup token and locked once done. The `signageforge:install`
      command stays for scripted installs.
- [x] **Web updates.** System page with the installed and available version;
      `signageforge:self-update` (also offline with `--package`); one-click
      install from the browser when `SIGNAGEFORGE_WEB_UPDATES=true`
- [x] Real update of an installed site with a package from `bin/build-release`
      (Windows, `--package`): code replaced, data and settings kept
- [x] First release published: v0.1.0, with its package and checksum
- [x] **`signageforge:upgrade` command** doing the same from the terminal.

## Managing screens and content

- [x] Per-user roles enforced in the UI (owner, admin, editor, viewer), with a Users page
- [x] Scheduling: time-of-day and day-of-week playlists per screen
- [x] Scheduling while offline: screens get their whole schedule and switch
      playlists on time with their own clock
- [x] Screen groups: a group's playlist and schedule apply to all its screens
- [x] Screen orientation (0°, 90°, 180°, 270°) and a settings page per screen
- [x] Widgets over the content: clock, weather (Open-Meteo), news ticker
- [x] Dashboard: screens at a glance (status, what plays now, what needs
      attention), a weekly view of each schedule, where playlists and media
      are used
- [ ] More widgets: RSS feeds, a QR code, a countdown
- [ ] Urgent message: take over one, several or all screens for a set time,
      then go back to the usual content on its own
- [ ] Start and end dates on media and on playlist items (content that expires)
- [ ] Preview a playlist in the browser before putting it on a screen
- [ ] A screenshot of what each screen really shows, sent by the player
- [ ] Zones: split a screen into areas playing different playlists
- [ ] History of who changed what

## Platform

- [ ] Several organizations on one install (multi-tenant)
- [ ] S3 / MinIO storage for media
- [x] Interface in English, French and Dutch (per-user choice, browser language by default)
