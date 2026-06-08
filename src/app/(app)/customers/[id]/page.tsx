import { CustomerDetailClient } from "@/features/customers/customer-detail-client";

export default async function CustomerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CustomerDetailClient id={id} />;
}
