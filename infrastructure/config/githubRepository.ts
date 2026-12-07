/**
 * The GitHub repository this build treats as "home".
 *
 * Update checks, release links and the issue/discussion shortcuts in Settings
 * all derive from here. This fork ships its own releases (HarmonyOS HAP plus
 * Windows builds), so the defaults point at the fork rather than at upstream
 * binaricat/Netcatty — otherwise the update banner advertises releases that
 * cannot be installed here.
 *
 * Keep this as the single source of truth: do not hardcode owner/repo strings
 * in components or services.
 */

export const NETCATTY_GITHUB_OWNER = "AzadKuu";
export const NETCATTY_GITHUB_REPO = "Netcatty";

/** `owner/repo`, as GitHub APIs and templates expect it. */
export const NETCATTY_REPOSITORY = `${NETCATTY_GITHUB_OWNER}/${NETCATTY_GITHUB_REPO}`;
export const NETCATTY_REPO_URL = `https://github.com/${NETCATTY_REPOSITORY}`;
export const NETCATTY_RELEASES_URL = `${NETCATTY_REPO_URL}/releases`;
export const NETCATTY_RELEASES_API_URL = `https://api.github.com/repos/${NETCATTY_REPOSITORY}/releases/latest`;
