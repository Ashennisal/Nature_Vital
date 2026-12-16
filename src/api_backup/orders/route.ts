import { NextResponse } from "next/server";
import { DataStore } from "@/lib/store";

export async function GET() {
  try {
    const orders = DataStore.getOrders();
    return NextResponse.json({ success: true, orders });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.customerName || !body.customerPhone || !body.deliveryAddress || !body.items || body.items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Missing required order information" },
        { status: 400 }
      );
    }

    const order = DataStore.createOrder({
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      customerEmail: body.customerEmail || "",
      deliveryAddress: body.deliveryAddress,
      city: body.city || "Nairobi",
      paymentMethod: body.paymentMethod || "M-PESA",
      paymentStatus: body.paymentStatus || "PENDING",
      orderStatus: "PENDING",
      mpesaReceipt: body.mpesaReceipt || "",
      totalAmount: Number(body.totalAmount),
      subtotal: Number(body.subtotal),
      deliveryFee: Number(body.deliveryFee || 300),
      notes: body.notes || "",
      items: body.items,
    });

    return NextResponse.json({ success: true, order });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to place order" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    if (!body.orderId || !body.orderStatus) {
      return NextResponse.json(
        { success: false, error: "orderId and orderStatus are required" },
        { status: 400 }
      );
    }

    const updated = DataStore.updateOrderStatus(
      body.orderId,
      body.orderStatus,
      body.paymentStatus
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, order: updated });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update order" },
      { status: 500 }
    );
  }
}
