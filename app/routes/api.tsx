// Testing the api

import type { Route } from './+types/home';
import * as chats_api from '~/routes/api/chats';

export async function loader({ params }: Route.LoaderArgs) {
  const results = await chats_api.get('24344514-55f0-49b2-993c-6501d40dfada');
  return results;
}
