import React from "react";
import { INITIAL_PRODUCTS } from "@/lib/initialData";
import ProductDetailClient from "./ProductDetailClient";

export async function generateStaticParams() {
  return INITIAL_PRODUCTS.map((p) => ({
    slug: p.slug,
  }));
}

export default function ProductDetailPage() {
  return <ProductDetailClient />;
}
