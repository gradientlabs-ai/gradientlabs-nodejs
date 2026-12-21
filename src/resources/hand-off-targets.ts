import type { HttpClient } from "../internal/http.js";
import type { RequestConfig } from "../request-config.js";
import type {
  DeleteHandOffTargetParams,
  HandOffTarget,
  UpsertHandOffTargetParams,
} from "../models/hand-off-targets.js";

interface ListHandOffTargetsResponse {
  targets: HandOffTarget[];
}

/**
 * Hand-off target management endpoints. Requires a Management API key.
 */
export class HandOffTargets {
  constructor(private readonly http: HttpClient) {}

  /**
   * Lists the hand-off targets created through this API. Targets set up in the
   * Gradient Labs app or for a connected support platform aren't included.
   */
  async list(config: RequestConfig = {}): Promise<HandOffTarget[]> {
    const rsp = await this.http.request<ListHandOffTargetsResponse>("GET", "hand-off-targets", {
      signal: config.signal,
    });
    return rsp.targets;
  }

  /** Creates or updates a hand-off target. */
  upsert(params: UpsertHandOffTargetParams, config: RequestConfig = {}): Promise<void> {
    return this.http.request("POST", "hand-off-targets", { body: params, signal: config.signal });
  }

  /** Deletes a hand-off target by the ID it was created with. Deleting one already deleted succeeds. */
  delete(params: DeleteHandOffTargetParams, config: RequestConfig = {}): Promise<void> {
    return this.http.request("DELETE", "hand-off-targets", {
      query: { id: params.id },
      signal: config.signal,
    });
  }
}
