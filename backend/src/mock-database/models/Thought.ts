import path from 'path';
import { BaseModel, DataRecord } from '../BaseModel';

export interface ThoughtRecord extends DataRecord {
  createdUser: number; // References User.id
  text: string;
}

const THOUGHT_DB_PATH = path.join(__dirname, '..', 'seeders', 'thoughts.json');

export class Thought extends BaseModel<ThoughtRecord> implements ThoughtRecord {
  // REQUIRED: Specify the file path for this model
  public static filePath: string = THOUGHT_DB_PATH;

  // REQUIRED: Instance properties matching the record interface
  public createdUser: number;
  public text: string;

  // Custom constructor for the Thought model
  constructor(data: Partial<ThoughtRecord>) {
    super(data);
    this.createdUser = data.createdUser || 0;
    this.text = data.text || '';
    if (data.id) {
      this.id = data.id;
    }
  }

  /**
   * Static factory function to create and immediately save a new thought record.
   */
  public static create(data: Omit<ThoughtRecord, 'id'>): Thought {
    const newThought = new Thought(data);
    newThought.save();
    return newThought;
  }

  /**
   * Get all thoughts
   */
  public static getAll(): Thought[] {
    return this.findAll<ThoughtRecord, Thought>();
  }

  /**
   * Get thought by ID
   */
  public static getById(id: number): Thought | undefined {
    return this.findById<ThoughtRecord, Thought>(id);
  }

  /**
   * Get thoughts by user ID
   */
  public static getByUserId(userId: number): Thought[] {
    const allThoughts = this.getAll();
    return allThoughts.filter(thought => thought.createdUser === userId);
  }
}

