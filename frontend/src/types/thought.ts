export interface Thought {
  id: number;
  createdUser: number;
  text: string;   
  beliefCounts?: {
    believe: number;
    disbelief: number;
    unsure: number;
  };
  userBelief?: 'believe' | 'disbelief' | 'unsure' | null;
  userBeliefId?: number | null; // <--- Add this
}