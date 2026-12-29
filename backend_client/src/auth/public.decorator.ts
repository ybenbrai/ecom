import { SetMetadata } from '@nestjs/common';

/** Marks a route that works without logging in. */
export const Public = () => SetMetadata('access', 'public');
/** Marks a route for any logged-in user. All other routes are for the admin only. */
export const LoggedIn = () => SetMetadata('access', 'user');
