import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth"; // Adjust this path
import prisma from "@repo/db/client";

type Transaction = {
  id: string;
  type: "ON_RAMP" | "P2P";
  title: string;
  description: string;
  amount: number;
  date: Date;
  status: string;
  direction: "IN" | "OUT";
};

function formatAmount(amount: number) {
  // Assuming amounts are stored in paise.
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount / 100);
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Success: "bg-green-100 text-green-700",
    Completed: "bg-green-100 text-green-700",
    Processing: "bg-yellow-100 text-yellow-700",
    Failure: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        styles[status] ?? "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

export default async function TransactionsPage() {
  const session = await getServerSession(authOptions);

  const userId = Number((session?.user as { id?: string } | undefined)?.id);

  if (!session?.user || !Number.isInteger(userId) || userId <= 0) {
    return (
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-semibold">Transactions</h1>
        <p className="mt-4 text-slate-500">
          Please sign in to view your transactions.
        </p>
      </main>
    );
  }

  // Fetch both transaction types from PostgreSQL.
  const [onRampTransactions, p2pTransfers] = await Promise.all([
    prisma.onRampTransaction.findMany({
      where: { userId },
      orderBy: { startTime: "desc" },
    }),

    prisma.p2pTransfer.findMany({
      where: {
        OR: [{ fromUserId: userId }, { toUserId: userId }],
      },
      include: {
        fromUser: {
          select: { name: true, email: true },
        },
        toUser: {
          select: { name: true, email: true },
        },
      },
      orderBy: { timestamp: "desc" },
    }),
  ]);

  // Convert both database results into a common transaction structure.
  const transactions: Transaction[] = [
    ...onRampTransactions.map((tx) => ({
      id: `onramp-${tx.id}`,
      type: "ON_RAMP" as const,
      title: "Money Added",
      description: `Via ${tx.provider}`,
      amount: tx.amount,
      date: tx.startTime,
      status: tx.status,
      direction: "IN" as const,
    })),

    ...p2pTransfers.map((tx) => {
      const isSent = tx.fromUserId === userId;
      const otherUser = isSent ? tx.toUser : tx.fromUser;

      return {
        id: `p2p-${tx.id}`,
        type: "P2P" as const,
        title: isSent ? "Money Sent" : "Money Received",
        description: isSent
          ? `To ${otherUser.name ?? otherUser.email}`
          : `From ${otherUser.name ?? otherUser.email}`,
        amount: tx.amount,
        date: tx.timestamp,
        status: "Completed",
        direction: isSent ? ("OUT" as const) : ("IN" as const),
      };
    }),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());

  const totalAdded = onRampTransactions.reduce((sum, tx) => sum + tx.amount, 0);

  const totalSent = p2pTransfers
    .filter((tx) => tx.fromUserId === userId)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalReceived = p2pTransfers
    .filter((tx) => tx.toUserId === userId)
    .reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <main className="min-h-screen flex-1 bg-slate-50 px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Transactions</h1>
          <p className="mt-2 text-sm text-slate-500">
            View all your wallet activity in one place.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total Added</p>
            <p className="mt-2 text-2xl font-bold text-green-600">
              {formatAmount(totalAdded)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total Sent</p>
            <p className="mt-2 text-2xl font-bold text-red-600">
              {formatAmount(totalSent)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total Received</p>
            <p className="mt-2 text-2xl font-bold text-green-600">
              {formatAmount(totalReceived)}
            </p>
          </div>
        </div>

        {/* Transaction History */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
            <div>
              <h2 className="font-semibold text-slate-900">Recent Activity</h2>
              <p className="mt-1 text-sm text-slate-500">
                {transactions.length} transactions
              </p>
            </div>
          </div>

          {transactions.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="text-4xl">↔</div>
              <h3 className="mt-4 font-semibold text-slate-800">
                No transactions yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Your wallet transactions will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex flex-col gap-4 px-6 py-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                >
                  {/* Transaction Details */}
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl ${
                        tx.direction === "IN"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {tx.direction === "IN" ? "↓" : "↑"}
                    </div>

                    <div>
                      <p className="font-semibold text-slate-800">{tx.title}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {tx.description}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {formatDate(tx.date)}
                      </p>
                    </div>
                  </div>

                  {/* Amount and Status */}
                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="text-left sm:text-right">
                      <p
                        className={`font-semibold ${
                          tx.direction === "IN"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {tx.direction === "IN" ? "+" : "-"}
                        {formatAmount(tx.amount)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {tx.type === "P2P" ? "P2P Transfer" : "Add Money"}
                      </p>
                    </div>

                    <StatusBadge status={String(tx.status)} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
