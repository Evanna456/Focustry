import Users from '../../models/users';
import Sessions from '../../models/sessions';
import IPWhitelists from '../../models/ip_whitelists';

export interface Database {
  users: Users;
  sessions: Sessions;
  ip_whitelists: IPWhitelists;
}
