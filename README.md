# Saravanaa Bhavan Canada

Local Next.js project foundation.

```sh
npm ci
npm run dev
npm run typecheck
npm run build
```

Open http://localhost:3000 for development. The App Router has seven primary routes.

## Content

- `content/branches.ts` holds locations, hours, buffet schedules and provider links. Sources are the Canadian site's contact, menu and buffet pages and the branch-specific Uber Eats storefronts. Verify schedules, provider links and branch details before launch.
- `content/site.ts` holds navigation, signature dish copy and the enquiry email. The signature list illustrates the cuisine. Branch menu links supply the current location-specific selections.
- `public/media` contains the Saravanaa Bhavan logo and images sourced from Canadian table-tent materials for local review. Confirm publication approval and add final dish photography, event imagery, testimonials and brand film as those assets become available.

The contact and catering forms prepare an email draft locally. Connect a submission handler and add Zod validation there when an enquiry delivery service is available.
