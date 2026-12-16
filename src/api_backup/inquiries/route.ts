import { NextResponse } from "next/server";
import { DataStore } from "@/lib/store";

export async function GET() {
  try {
    const inquiries = DataStore.getInquiries();
    return NextResponse.json({ success: true, inquiries });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch inquiries" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { success: false, error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const inquiry = DataStore.createInquiry({
      name: body.name,
      email: body.email,
      phone: body.phone || "",
      subject: body.subject || "General Inquiry",
      message: body.message,
    });

    return NextResponse.json({ success: true, inquiry });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to send inquiry" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json(
        { success: false, error: "id is required" },
        { status: 400 }
      );
    }

    const ok = DataStore.markInquiryRead(body.id);
    return NextResponse.json({ success: ok });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update inquiry" },
      { status: 500 }
    );
  }
}
