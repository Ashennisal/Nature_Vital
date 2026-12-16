import { NextResponse } from "next/server";
import { DataStore } from "@/lib/store";

export async function GET() {
  try {
    const faqs = DataStore.getFAQs();
    return NextResponse.json({ success: true, faqs });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch FAQs" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.question || !body.answer) {
      return NextResponse.json(
        { success: false, error: "Question and answer are required" },
        { status: 400 }
      );
    }

    const faq = DataStore.saveFAQ(body);
    return NextResponse.json({ success: true, faq });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to save FAQ" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, error: "FAQ ID is required" },
        { status: 400 }
      );
    }

    const deleted = DataStore.deleteFAQ(id);
    return NextResponse.json({ success: deleted });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to delete FAQ" },
      { status: 500 }
    );
  }
}
