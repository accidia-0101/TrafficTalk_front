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

export function getLocalVideoUrl(cameraId: string): string {
    // cam-3 → /videos/cam-3.mp4
    return `/videos/${cameraId}.mp4`
}
