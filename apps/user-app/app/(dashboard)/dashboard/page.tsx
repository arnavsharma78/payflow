import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
  Wallet,
  History,
  Send,
  TrendingUp,
  Clock,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  ShieldCheck,
} from "lucide-react";

const transactions = [
  {
    id: 1,
    title: "Added to Wallet",
    description: "HDFC Bank · Today, 10:42 AM",
    amount: "+ ₹2,000",
    type: "credit",
    status: "Success",
  },
  {
    id: 2,
    title: "P2P Transfer",
    description: "Sent to Rahul Sharma · Today, 09:20 AM",
    amount: "- ₹500",
    type: "debit",
    status: "Success",
  },
  {
    id: 3,
    title: "Added to Wallet",
    description: "ICICI Bank · Yesterday",
    amount: "+ ₹1,500",
    type: "credit",
    status: "Success",
  },
  {
    id: 4,
    title: "P2P Transfer",
    description: "Sent to Aman Verma · Yesterday",
    amount: "- ₹250",
    type: "debit",
    status: "Processing",
  },
];

const actions = [
  {
    title: "Add Money",
    description: "Add funds to your wallet",
    href: "/transfer",
    icon: Plus,
    style: "bg-blue-50 text-blue-600",
  },
  {
    title: "Send Money",
    description: "Transfer money instantly",
    href: "/p2p",
    icon: Send,
    style: "bg-purple-50 text-purple-600",
  },
  {
    title: "Transactions",
    description: "Check your payment history",
    href: "/transactions",
    icon: History,
    style: "bg-orange-50 text-orange-600",
  },
];

export default function Dashboard() {
  // Replace these demo values with actual Prisma data.
  const walletBalance = 12500;
  const totalAdded = 8500;
  const totalTransferred = 3250;

  return (
    <main className="min-h-screen flex-1 bg-slate-50 px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Page heading */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Welcome back 👋
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Here's an overview of your wallet and recent activity.
            </p>
          </div>

          <Link
            href="/transfer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Money
          </Link>
        </section>

        {/* Wallet balance and statistics */}
        <section className="grid gap-6 lg:grid-cols-3">
          {/* Wallet card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-7 text-white shadow-lg lg:col-span-2">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
            <div className="absolute -bottom-32 right-32 h-64 w-64 rounded-full bg-white/5" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-blue-100">
                  <Wallet size={21} />
                  <span className="text-sm font-medium">
                    Total Wallet Balance
                  </span>
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs">
                  My Wallet
                </span>
              </div>

              <h2 className="mt-8 text-4xl font-bold tracking-tight">
                ₹{walletBalance.toLocaleString("en-IN")}
              </h2>

              <p className="mt-2 text-sm text-blue-100">Available balance</p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/transfer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                  <Plus size={17} />
                  Add Money
                </Link>

                <Link
                  href="/p2p"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
                >
                  <Send size={17} />
                  Send Money
                </Link>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                  <ArrowDownLeft size={21} />
                </div>
                <TrendingUp size={18} className="text-emerald-500" />
              </div>

              <p className="mt-4 text-sm text-slate-500">Total Money Added</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900">
                ₹{totalAdded.toLocaleString("en-IN")}
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-orange-50 p-2.5 text-orange-600">
                  <ArrowUpRight size={21} />
                </div>
                <TrendingUp size={18} className="text-orange-500" />
              </div>

              <p className="mt-4 text-sm text-slate-500">
                Total Money Transferred
              </p>
              <h3 className="mt-1 text-2xl font-bold text-slate-900">
                ₹{totalTransferred.toLocaleString("en-IN")}
              </h3>
            </div>
          </div>
        </section>

        {/* Quick actions */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage your money with ease.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {actions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  href={action.href}
                  key={action.title}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                >
                  <div className={`rounded-xl p-3 ${action.style}`}>
                    <Icon size={23} />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">
                      {action.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {action.description}
                    </p>
                  </div>

                  <ChevronRight
                    size={19}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Recent transactions */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Transactions
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your latest wallet activity.
              </p>
            </div>

            <Link
              href="/transactions"
              className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All
              <ChevronRight size={17} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {transactions.map((transaction) => {
              const isCredit = transaction.type === "credit";
              const Icon = isCredit ? ArrowDownLeft : ArrowUpRight;

              return (
                <div
                  key={transaction.id}
                  className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 transition hover:bg-slate-50"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`rounded-full p-3 ${
                        isCredit
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {transaction.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {transaction.description}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p
                      className={`text-sm font-bold ${
                        isCredit ? "text-emerald-600" : "text-slate-900"
                      }`}
                    >
                      {transaction.amount}
                    </p>

                    <span
                      className={`mt-1 inline-flex items-center gap-1 text-xs ${
                        transaction.status === "Success"
                          ? "text-emerald-600"
                          : "text-amber-600"
                      }`}
                    >
                      {transaction.status === "Success" ? (
                        <CheckCircle2 size={13} />
                      ) : (
                        <Clock size={13} />
                      )}
                      {transaction.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Security information */}
        <section className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Your payments are secure
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Manage your digital wallet and track your transactions in one
              place.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
