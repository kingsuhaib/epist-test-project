import path from 'path';
import { BaseModel, DataRecord } from '../BaseModel';

export interface UserRecord extends DataRecord {
  name: string;
  email: string;
}

const USER_DB_PATH = path.join(__dirname, '..', 'seeders', 'users.json');

export class User extends BaseModel<UserRecord> implements UserRecord {
  // REQUIRED: Specify the file path for this model
  public static filePath: string = USER_DB_PATH;

  // REQUIRED: Instance properties matching the record interface
  public name: string;
  public email: string;

  // Custom constructor for the User model
  constructor(data: Partial<UserRecord>) {
    super(data);
    this.name = data.name || '';
    this.email = data.email || '';
    if (data.id) {
      this.id = data.id;
    }
  }

  /**
   * Static factory function to create and immediately save a new user record.
   */
  public static create(data: Omit<UserRecord, 'id'>): User {
    const newUser = new User(data);
    newUser.save();
    return newUser;
  }

  /**
   * Get all users
   */
  public static getAll(): User[] {
    return this.findAll<UserRecord, User>();
  }

  /**
   * Get user by ID
   */
  public static getById(id: number): User | undefined {
    return this.findById<UserRecord, User>(id);
  }
}

