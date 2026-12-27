// Single source of truth for firm facts that appear in several places on the site.
// Change a value here and every section picks it up.

// Spoken form used inside sentences, e.g. "a national IP law firm of nearly 600 users".
export const FIRM_USERS_TEXT = 'nearly 600'

// Short form used in the hero stat tile. CountUp treats a leading "~" as a prefix.
export const FIRM_USERS_TILE = '~600'

// Direct reports in the Systems Support team.
export const TEAM_SIZE = 6

// Shown in the footer. Set by hand so it only changes when the site content does,
// instead of showing today's date on every visit.
export const LAST_UPDATED = 'December 2026'

export const YEARS_IN_IT = '25+'
export const OFFICE_COUNT = 7

/** Public career scope. Use one shared source for the homepage metrics. */
export const CAREER_FACTS = [
  { value: YEARS_IN_IT, label: 'Years in IT' },
  { value: FIRM_USERS_TILE, label: 'Users supported' },
  { value: String(OFFICE_COUNT), label: 'Offices nationwide' },
  { value: String(TEAM_SIZE), label: 'Team members led' },
] as const
