import { NextResponse } from "next/server";
import { DataStore } from "@/lib/store";

export async function GET() {
  try {
    const consultations = DataStore.getConsultations();
    return NextResponse.json({ success: true, consultations });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch consultations" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.fullName || !body.phone || !body.condition) {
      return NextResponse.json(
        { success: false, error: "Full name, phone, and condition are required" },
        { status: 400 }
      );
    }

    const consultation = DataStore.createConsultation({
      fullName: body.fullName,
      phone: body.phone,
      email: body.email || "",
      age: body.age ? Number(body.age) : undefined,
      gender: body.gender || "Other",
      condition: body.condition,
      preferredDate: body.preferredDate || "",
      preferredTime: body.preferredTime || "",
      message: body.message || "",
    });

    return NextResponse.json({ success: true, consultation });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to book consultation" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    if (!body.id || !body.status) {
      return NextResponse.json(
        { success: false, error: "id and status are required" },
        { status: 400 }
      );
    }

    const updated = DataStore.updateConsultationStatus(body.id, body.status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Consultation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, consultation: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update consultation" },
      { status: 500 }
    );
  }
}
