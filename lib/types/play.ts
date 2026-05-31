/* -----------------------------------------------------------------------------
 * Copyright (c) 2025
 *
 * Authors:
 *   Zhenyan Xing
 *     School of Electrical Engineering and Computer Science,
 *     University of Ottawa
 *     zxing045@uottawa.ca
 *
 * All rights reserved.
 * ----------------------------------------------------------------------------- */

export interface PlaySessionResponse {
    ok: boolean
    session_id: string
    sse_alerts_url: string
}
