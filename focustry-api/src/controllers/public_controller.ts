import Controller from './controller';

export default class PublicController extends Controller {
  async check(req: any, res: any) {
    res.send('ExpressJS running');
  }
}
