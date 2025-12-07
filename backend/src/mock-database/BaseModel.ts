import * as fs from 'fs';
/**
 * Defines the minimum requirement for any record: a unique identifier.
 */
export interface DataRecord {
  id: number;
}

/**
 * The Base Model providing core CRUD logic for JSON file persistence.
 * @template T The data structure of the model, extending DataRecord.
 */
export abstract class BaseModel<T extends DataRecord> {
  // This static property MUST be defined in derived classes to point to the data file.
  public static filePath: string;
  
  // Instance property for the record ID.
  public id: number = 0;

  /**
   * Constructor takes partial data, typically used internally by findById.
   */
  constructor(data: Partial<T>) {
    // Assign all data properties to the instance.
    Object.assign(this, data);
  }

  /**
   * Reads all records from the derived class's specific JSON file.
   * @returns An array of records of type T.
   */
  public static readAll<T extends DataRecord>(filePath: string): T[] {
    try {
      // Read the file synchronously
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data) as T[];
    } catch (error) {
      // If the file doesn't exist (ENOENT) or is invalid, treat it as an empty database.
      if (error instanceof Error && 'code' in error && (error as any).code === 'ENOENT') {
        return [];
      }
      console.error(`Error reading file ${filePath}:`, error);
      return [];
    }
  }

  /**
   * Writes the entire array of records back to the JSON file.
   * @param records The array of records to write.
   */
  public static writeAll<T extends DataRecord>(filePath: string, records: T[]): void {
    try {
      // Stringify with pretty printing (2 spaces)
      const data = JSON.stringify(records, null, 2);
      fs.writeFileSync(filePath, data, 'utf-8');
    } catch (error) {
      console.error(`Error writing to file ${filePath}:`, error);
    }
  }

  /**
   * Finds all records and returns instances of the derived model.
   */
  public static findAll<T, M>(
    this: {
      new(data: T): M;
      filePath: string;
      readAll(filePath: string): T[]
    },
    options?: { where: Partial<T> }
  ): M[] {
    const records = this.readAll(this.filePath);

    if (!options?.where) {
      return records.map((record: T) => new this(record));
    }

    const keys = Object.keys(options.where) as (keyof T)[];

    return records
      .filter((record: T) =>
        keys.every((k) => record[k] === options.where![k])
      )
      .map((record: T) => new this(record));
  }

  /**
   * Finds a record by where parameters and returns a new instance of the derived model.
   * The 'this' type ensures that the constructor of the derived class is used.
   */
  public static findOne<T extends DataRecord, M extends BaseModel<T>>(
    this: { new(data: T): M; filePath: string; readAll<T extends DataRecord>(filePath: string): T[] },
    options: { where: Partial<T> }
  ): M | undefined {
    const filePath = this.filePath;
    const records = this.readAll<T>(filePath);
    const where = options?.where ?? {};
    const keys = Object.keys(where) as (keyof T)[];

    const recordData = records.find((r: T) =>
      keys.every((k) => r[k] === where[k])
    );

    return recordData ? new this(recordData) : undefined;
  }


  /**
     * Finds a record by its ID and returns a new instance of the derived model.
     * The 'this' type ensures that the constructor of the derived class is used.
     */
  public static findById<T extends DataRecord, M extends BaseModel<T>>(
    this: { new(data: T): M; filePath: string; readAll<T extends DataRecord>(filePath: string): T[] },
    id: number
  ): M | undefined {
    // Get the specific file path from the derived class
    const filePath = this.filePath;
    const records = this.readAll<T>(filePath);
    const recordData = records.find((r: T) => r.id === id);

    if (recordData) {
      // Instantiate the derived model (M) with the found data
      return new this(recordData);
    }
    return undefined;
  }


  /**
   * Instance method to save the current object's state to the JSON file.
   * It handles both creation (if no ID) and updating (if ID exists).
   */
  public save(): void {
    // Get the constructor of the current instance (e.g., 'User')
    const Ctor = this.constructor as typeof BaseModel;
    const filePath = (Ctor as any).filePath;

    // 1. Get all current records
    const records = Ctor.readAll<T>(filePath);
    
    // 2. Prepare the data to be saved (the current instance)
    const recordToSave = this as unknown as T;
    
    if (this.id) {
      // --- Update Existing Record ---
      const index = records.findIndex(r => r.id === this.id);
      if (index !== -1) {
        records[index] = recordToSave;
      } else {
        // If ID is set but not found in the file, treat as a new record.
        records.push(recordToSave);
      }
    } else {
      // --- Create New Record ---
      // Generate a simple unique ID based on existing records
      const maxId = records.length > 0 ? Math.max(...records.map(r => r.id)) : 0;
      this.id = maxId + 1;
      recordToSave.id = this.id;
      records.push(recordToSave);
    }

    // 3. Write back the updated list using fs.writeFileSync
    Ctor.writeAll(filePath, records);
  }

  /**
   * Deletes the current record from the JSON file.
   */
  public delete(): void {
    if (!this.id) {
      console.warn('Cannot delete record without an ID');
      return;
    }

    const Ctor = this.constructor as typeof BaseModel;
    const filePath = (Ctor as any).filePath;

    // 1. Get all current records
    const records = Ctor.readAll<T>(filePath);
    
    // 2. Filter out the current record
    const updatedRecords = records.filter(r => r.id !== this.id);
    
    // 3. Write back the updated list
    Ctor.writeAll(filePath, updatedRecords);
  }

  /**
   * Converts the model instance to a plain object.
   */
  public toJSON(): T {
    return { ...this } as unknown as T;
  }
}

