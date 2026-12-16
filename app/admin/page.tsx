import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <h1 className="mb-8 text-3xl font-bold">Inquiries</h1>
      {inquiries.length === 0 ? (
        <p className="text-slate-500">No inquiries yet.</p>
      ) : (
        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <div key={inquiry.id} className="rounded-xl border p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">{inquiry.name}</h2>
                <span className="text-sm text-slate-500">
                  {new Date(inquiry.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-slate-600">{inquiry.email}</p>
              <p className="mt-2 text-sm">{inquiry.message}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
