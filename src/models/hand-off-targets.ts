/** A hand-off target (team, agent, or queue) a conversation can be routed to. */
export interface HandOffTarget {
  id: string;
  name: string;
  ref: string;
}

export interface UpsertHandOffTargetParams {
  id: string;
  name: string;
  /** Optional name a back-office test case uses to refer to this target. */
  ref?: string;
}

export interface DeleteHandOffTargetParams {
  id: string;
}
