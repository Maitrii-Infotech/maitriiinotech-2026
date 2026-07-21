/** /api/careers/jobs — lists current open positions (Careers page reads this). */

import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import MaitriiJob from "@/models/MaitriiJob";
import { DEFAULT_JOBS } from "@/data/careers";

export const runtime = "nodejs";

export async function GET() {
  try {
    await dbConnect();

    let jobs = await MaitriiJob.find().sort({ createdAt: -1 }).lean();

    if (jobs.length === 0) {
      await MaitriiJob.insertMany(DEFAULT_JOBS);
      jobs = await MaitriiJob.find().sort({ createdAt: -1 }).lean();
    }

    return NextResponse.json({
      ok: true,
      jobs: jobs.map((j) => ({
        id: String(j._id),
        title: j.title,
        type: j.type,
        location: j.location,
        experience: j.experience,
        description: j.description,
      })),
    });
  } catch (error) {
    console.error("Careers jobs GET error:", error);
    // Fall back to static defaults so the careers page still renders offline/DB-down.
    return NextResponse.json({
      ok: true,
      jobs: DEFAULT_JOBS.map((j, i) => ({
        id: `default-${i}`,
        title: j.title,
        type: j.type,
        location: j.location,
        experience: j.experience,
        description: j.description,
      })),
      degraded: true,
    });
  }
}
