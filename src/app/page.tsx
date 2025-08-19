export default function Home() {
  return (
    <main className="container py-10 space-y-6">
      <h1 className="text-3xl font-bold">Tasty Bites</h1>
      <p className="text-gray-600">Order pickup in minutes. Fresh. Fast. Mobile‑friendly.</p>
      <div className="flex gap-3">
        <a className="btn-primary" href="/menu">Browse Menu</a>
        <a className="btn" href="/admin">Staff/Admin</a>
      </div>
    </main>
  );
}