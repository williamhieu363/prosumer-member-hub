// Liveness-only: chỉ xác nhận tiến trình Next.js đang chạy. Không kiểm tra Supabase.
export const dynamic = 'force-dynamic';

export async function GET() {
  return new Response(JSON.stringify({ status: 'ok', service: 'prosumer-member-hub' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
