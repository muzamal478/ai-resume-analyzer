import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("resume") as File;

    if (!file) {
      return NextResponse.json({ success: false, message: "No file uploaded" }, { status: 400 });
    }

    // Mock AI analysis (replace with real AI integration later)
    const mockResults = [
      { title: "Skills Match", description: "Your strongest skills & gaps", score: 85 },
      { title: "Experience Fit", description: "Experience vs job role", score: 78 },
      { title: "ATS Score", description: "Resume pass rate in ATS", score: 92 },
      { title: "Resume Feedback", description: "Formatting & content tips", score: 88 },
    ];

    return NextResponse.json({ success: true, results: mockResults });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, message: "Upload failed" }, { status: 500 });
  }
}
