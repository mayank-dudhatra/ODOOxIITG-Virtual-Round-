import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BellRing,
  Building2,
  Camera,
  CreditCard,
  Globe,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const featureCards = [
  {
    icon: Camera,
    title: "AI Receipt OCR",
    description: "Capture bills instantly, auto-extract line items, and reduce manual entry errors.",
  },
  {
    icon: Workflow,
    title: "Approval Automation",
    description: "Dynamic role-based approvals for employee, manager, and finance teams.",
  },
  {
    icon: Globe,
    title: "Multi-Currency Engine",
    description: "Lock rates, convert confidently, and reconcile global spend with clarity.",
  },
  {
    icon: CreditCard,
    title: "Corporate Card Sync",
    description: "Bring card transactions, receipts, and policy checks into one live stream.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Track spend trends, approval cycles, and category outliers in dashboards.",
  },
  {
    icon: BellRing,
    title: "Smart Notifications",
    description: "Receive timely nudges for pending approvals and policy-risk expenses.",
  },
];

const workflowSteps = [
  {
    title: "Capture",
    detail: "Submit expense with receipt upload or smart OCR scan.",
  },
  {
    title: "Validate",
    detail: "System checks policy rules, category, and amount thresholds.",
  },
  {
    title: "Approve",
    detail: "Managers review and act through prioritized approval queues.",
  },
  {
    title: "Settle",
    detail: "Auto-batch reimbursements and close books with finance visibility.",
  },
];

const Landing = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-0 top-32 h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-[22rem] w-[22rem] rounded-full bg-indigo-300/20 blur-3xl" />
      </div>

      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-6 pb-16 pt-8 md:px-10 lg:px-12">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-hero shadow-elevated">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-lg font-semibold">SpendFlow</p>
              <p className="text-xs text-muted-foreground">Smart Expense Management</p>
            </div>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <Button asChild variant="ghost">
              <Link to="/auth?mode=login">Login</Link>
            </Button>
            <Button asChild>
              <Link to="/auth?mode=signup">Get Started</Link>
            </Button>
          </div>
        </motion.header>

        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-8"
          >
            <Badge className="rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide">
              <Sparkles className="mr-1 h-3.5 w-3.5" />
              AI-Powered Finance Operations
            </Badge>

            <div className="space-y-5">
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Expense Workflows That Feel
                <span className="gradient-text"> Fast, Transparent, and Scalable</span>
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground">
                From receipt capture to final reimbursement, this platform helps teams submit, approve,
                and analyze expenses with speed and policy confidence.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="shadow-lg shadow-primary/25">
                <Link to="/auth?mode=signup">
                  Create Account
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-background/70">
                <Link to="/auth?mode=login">Login to Dashboard</Link>
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {["Policy Safe", "Role Aware", "Audit Ready"].map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + idx * 0.1, duration: 0.45 }}
                  className="glass-card flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium"
                >
                  <BadgeCheck className="h-4 w-4 text-primary" />
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid gap-4"
          >
            {workflowSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.12 }}
              >
                <Card className="glass-card rounded-2xl border-white/30 p-5">
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.detail}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mx-auto mb-16 w-full max-w-7xl px-6 md:px-10 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Everything Your Finance Team Needs</h2>
            <p className="mt-2 text-muted-foreground">Purpose-built modules for modern expense operations.</p>
          </div>
          <ShieldCheck className="hidden h-8 w-8 text-primary sm:block" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {featureCards.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <Card className="glass-card h-full rounded-2xl border-white/30 p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-2 text-primary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto mb-12 w-full max-w-7xl px-6 pb-6 md:px-10 lg:px-12">
        <Card className="glass-card rounded-3xl border-white/30 p-8 sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h3 className="text-2xl font-bold sm:text-3xl">Ready to streamline your company expenses?</h3>
              <p className="mt-2 text-muted-foreground">
                Start with secure sign up for your organization, or jump into your account and continue approvals.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button asChild size="lg" variant="outline" className="bg-background/70">
                <Link to="/auth?mode=login">Login</Link>
              </Button>
              <Button asChild size="lg">
                <Link to="/auth?mode=signup">Sign Up</Link>
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
};

export default Landing;