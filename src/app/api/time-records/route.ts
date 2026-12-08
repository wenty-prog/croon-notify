import { verifyCronRequest } from "@/lib/cronAuth";
import { connectToDatabase } from "@/lib/mongodb";
import { TimeRecordModel } from "@/models/TimeRecord";

// 供 cron-job.org 以 GET 定時呼叫，需帶 Authorization: Bearer <CRON_SECRET>
// 驗證通過後寫入一筆當下時間
export async function GET(request: Request): Promise<Response> {
  const auth = verifyCronRequest(request);
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  try {
    await connectToDatabase();
    const record = await TimeRecordModel.create({ triggeredAt: new Date() });

    return Response.json(
      { id: record._id.toString(), triggeredAt: record.triggeredAt },
      { status: 201 },
    );
  } catch (error) {
    console.error("[time-records] 寫入失敗", error);
    return Response.json({ error: "寫入時間資料失敗" }, { status: 500 });
  }
}
