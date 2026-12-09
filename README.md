# Blink client links

These links open the corresponding Blink client when it is installed. In a browser, the same links offer to open the app or view the original page.

- [Open a Bluesky post](https://100xbuild.github.io/open/bluesky/?url=https%3A%2F%2Fbsky.app%2Fprofile%2Fbsky.app%2Fpost%2F3n2opitxdyc2j)
- [Open a Mastodon post](https://100xbuild.github.io/open/mastodon/?url=https%3A%2F%2Ffosstodon.org%2F%40fosstodon%2F117043974310447808)

Use an HTTPS post or profile URL as the percent-encoded `url` argument. The link does not carry any account information.

## App Store privacy and support pages

Each client has an English and Simplified Chinese privacy policy and support page. The support pages link to the corresponding policy and use Blink’s existing support mailbox.

| Client | Privacy Policy URL | Support URL |
| --- | --- | --- |
| Bluesky | [Privacy policy](https://100xbuild.github.io/privacy/bluesky/) | [Support](https://100xbuild.github.io/support/bluesky/) |
| Mastodon | [Privacy policy](https://100xbuild.github.io/privacy/mastodon/) | [Support](https://100xbuild.github.io/support/mastodon/) |

Publish `privacy/` and `support/` at the root of the existing GitHub Pages site. The Bluesky policy describes the activity inbox used by the distribution candidate. The Mastodon policy covers its optional encrypted Web Push flow. Reconcile each policy with the notification configuration in the build being submitted. [App privacy settings](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/) · [Support URL requirements](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/)
