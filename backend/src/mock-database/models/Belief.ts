import path from 'path';
import { BaseModel, DataRecord } from '../BaseModel';

type beliefType = "believe" | "disbelief" | "unsure";

export interface BeliefRecord extends DataRecord {
  userId: number;
  thoughtId: number;
  type: beliefType;
}

const BELIEF_DB_PATH = path.join(__dirname, '..', 'seeders', 'beliefs.json');

export class Belief extends BaseModel<BeliefRecord> implements BeliefRecord {
  public static filePath: string = BELIEF_DB_PATH;

  public userId: number;
  public thoughtId: number;
  public type: beliefType;

  constructor(data: Partial<BeliefRecord>) {
    super(data);
    this.userId = data.userId || 0;
    this.thoughtId = data.thoughtId || 0;
    this.type = data.type || 'believe';
    if (data.id) {
      this.id = data.id;
    }
  }

  public static create(data: Omit<BeliefRecord, 'id'>): Belief {
    const newBelief = new Belief(data);
    newBelief.save();
    return newBelief;
  }

  public static getAll(): Belief[] {
    return this.findAll<BeliefRecord, Belief>();
  }

  public static getById(id: number): Belief | undefined {
    return this.findById<BeliefRecord, Belief>(id);
  }

  public static getByUserId(id: number): Belief[] {
    const allBeliefs = this.getAll();
    return allBeliefs.filter(belief => belief.userId === id);
  }

  public static getByUserAndThought(userId: number, thoughtId: number): Belief | undefined {
    return this.findOne<BeliefRecord, Belief>({
      where: {
        userId,
        thoughtId
      }
    })
  }

  public static getCountsByThoughtId(thoughtId: number): { believe: number, disbelief: number, unsure: number } {
    const totalBeliefs = this.findAll<BeliefRecord, Belief>({
      where: {
        thoughtId
      }
    })
    const seperateCount = totalBeliefs.reduce((acc, belief) => {
      acc[belief.type] = (acc[belief.type] || 0) + 1;
      return acc;
    }, { believe: 0, disbelief: 0, unsure: 0 } as { believe: number, disbelief: number, unsure: number });
    return seperateCount;
  }
}