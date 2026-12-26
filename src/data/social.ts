export type SocialName = 'LinkedIn' | 'Instagram' | 'Facebook'

export interface SocialLink {
  name: SocialName
  url: string
}

/** Set to false to hide all the links below, and the footer with them. */
const showSocialLinks: boolean = true

/** Set one to false to hide only that link. */
const showLinkedIn: boolean = true
const showInstagram: boolean = true
const showFacebook: boolean = true

// Written as plain conditions so the build drops the address of a hidden link completely.
export const socialLinks: readonly SocialLink[] = [
  ...(showSocialLinks && showLinkedIn
    ? [{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/rajeshkumarravichandran10/' } as const]
    : []),
  ...(showSocialLinks && showInstagram
    ? [{ name: 'Instagram', url: 'https://www.instagram.com/frontendwithrajesh/' } as const]
    : []),
  ...(showSocialLinks && showFacebook
    ? [{ name: 'Facebook', url: 'https://www.facebook.com/aju.rajesh.2025/' } as const]
    : []),
]
