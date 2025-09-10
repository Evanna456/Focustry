import Controller from './controller';
import { htmlSpecialChars } from '../app/support/string';
import { db } from '../database/kysely_mariadb/database';
import { z } from 'zod/v4';
import dayjs from 'dayjs';

export default class PatientController extends Controller {
  async getPatientsV1(req: any, res: any) {
    const patients = await db
      .selectFrom('patients')
      .selectAll()
      .where('user_id', '=', parseInt(req.user_id))
      .execute();
    return res.status(200).json(patients);
  }
  async addPatientV1(req: any, res: any) {
    const patientValidation = z.object({
      firstname: z.string(),
      middlename: z.string(),
      lastname: z.string(),
      birthday: z.coerce.date(),
      address: z.string(),
      contact_no: z.string(),
    });
    const data = {
      firstname: htmlSpecialChars(req.body.firstname),
      middlename: htmlSpecialChars(req.body.middlename),
      lastname: htmlSpecialChars(req.body.lastname),
      birthday: dayjs(req.body.birthday, 'YYYY-MM-DD'),
      address: htmlSpecialChars(req.body.address),
      contact_no: htmlSpecialChars(req.body.contact_no),
    };
    const result = patientValidation.safeParse(data);
    if (!result.success) {
      return res.status(400).json(result.error[0]);
    }
    const patientNumber = await db
      .selectFrom('patients')
      .select(db.fn.countAll<number>().as('count'))
      .where('firstname', '=', result.data.firstname)
      .where('middlename', '=', result.data.middlename)
      .where('lastname', '=', result.data.lastname)
      .execute();

    if (patientNumber[0].count > 0) {
      return res.status(400).json('Patient already exist');
    } else if (patientNumber[0].count == 0) {
      await db
        .insertInto('patients')
        .values({
          user_id: req.user_id,
          firstname: result.data.firstname,
          middlename: result.data.middlename,
          lastname: result.data.lastname,
          birthday: result.data.birthday,
          address: result.data.address,
          contact_no: result.data.contact_no,
        })
        .execute();
      return res.status(200).json({ message: 'Success' });
    }
  }
}
