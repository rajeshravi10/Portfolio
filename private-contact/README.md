# Private contact details

**Status: contact details are currently shown on the site.** This folder is a reference copy, for hiding them
and restoring them again. Freelancing platforms may not allow contact details on linked sites.
This folder is tracked in Git but ignored by Vercel, so the folder itself is never deployed.
Anyone who can see the repository can see these details, so keep the repository private.
Nothing in `src/` may import from here.

| File | What it is |
|---|---|
| `contact-data.ts` | Email, phone and resume URL |
| `CopyEmailButton.tsx` | "Copy email" button component |
| `Rajeshkumar R Resume Frontend.pdf` | The resume |
| `original/` | The five changed source files as they were before the removal, for reference |

## Restore the data (needed by every item below, except "Hire me")

At the top of `src/data/profile.ts`, add this and fill in the values from `contact-data.ts`:

    export const profile = {
      email: '...',
      phone: '...',
      resumeUrl: '...',
    } as const

## Resume

1. Copy the PDF into `public/`, keeping its file name.
2. In `src/components/Hero/Hero.tsx`, import `profile` next to `hero` from `@/data/profile`, and add after "See my work":

       <ButtonLink variant="secondary" href={profile.resumeUrl} download>Download resume</ButtonLink>

## Contact section

1. Copy `CopyEmailButton.tsx` into `src/components/Contact/`.
2. In `src/components/Contact/Contact.tsx`, change the imports:

       import { ButtonLink, Orb, Reveal } from '@/components/common'
       import { contact, profile } from '@/data/profile'
       import { CopyEmailButton } from './CopyEmailButton'

3. Replace `<p className={styles.note}>{contact.note}</p>` with the lines you want back:

       <div className={styles.actions}>
         <ButtonLink variant="light" href={`mailto:${profile.email}`}>Email me</ButtonLink>
         <CopyEmailButton email={profile.email} />
         <ButtonLink variant="outline" href={profile.resumeUrl} download>Download resume</ButtonLink>
       </div>
       <p className={styles.note}>{`${profile.email} · ${profile.phone}`}</p>

4. In `Contact.module.css`, add:

       .actions { display: flex; flex-wrap: wrap; gap: 12px; position: relative; }

5. Remove `note` from `contact` in `src/data/profile.ts`.

## Header button

In `src/components/Header/Header.tsx`, change the last link in the menu back to:

    <ButtonLink variant="contrast" href="#contact" onClick={closeMenu}>Hire me</ButtonLink>

## Afterwards

Run `npm run lint` and `npm run build`, then redeploy. Copying the files in `original/` over the current
ones also works, but only if those files have not changed since.
