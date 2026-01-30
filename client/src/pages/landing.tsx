import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Braces,
  Building2,
  Check,
  ChevronDown,
  Code2,
  Command,
  Copy,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Paintbrush,
  Play,
  Rocket,
  ScanEye,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type Locale = "en" | "vi";

const copy = {
  en: {
    nav: {
      product: "Product",
      pricing: "Pricing",
      security: "Security",
      faq: "FAQ",
      cta: "Request demo",
      toggle: "VI",
    },
    hero: {
      badge: "Autonomous coding agent for teams",
      titleA: "Ship quality",
      titleB: "software—",
      titleC: "continuously.",
      subtitle:
        "Agent 3 runs a reflection loop: it plans, tests, fixes, and improves your application behind the scenes—so your team can focus on roadmap, not regressions.",
      quote:
        "Agent 3 now tests and fixes its code, constantly improving your application behind the scenes in a reflection loop.",
      primary: "Book an enterprise demo",
      secondary: "Watch 90-sec walkthrough",
      trust: "SOC2-ready controls • Private workspaces • Audit trails",
    },
    highlights: {
      title: "Everything you need to deploy an autonomous engineering teammate",
      subtitle:
        "Agent Chat for intent → Workflows for execution → Enterprise Controls for governance — all on a full-stack platform.",
    },
    modules: {
      chat: {
        label: "Agent Chat",
        title: "From prompt to plan—without losing context",
        body:
          "Bring code, screenshots, and architecture into a single thread. Agent 3 clarifies requirements, proposes diffs, and keeps a traceable decision log.",
        bullets: [
          "Context window with repo maps",
          "Diff-first responses",
          "Thread-level approvals",
        ],
      },
      workflows: {
        label: "Workflow Automation",
        title: "Automate the boring parts of shipping",
        body:
          "Turn repeatable engineering work into safe, auditable workflows—tests, migrations, deployments, incident playbooks.",
        bullets: [
          "Triggers + schedules",
          "Branch previews",
          "Policy-based gates",
        ],
      },
      enterprise: {
        label: "Enterprise Controls",
        title: "Governance that security teams actually like",
        body:
          "Role-based access control, audit trails, secret isolation, and workspace boundaries—built for early enterprise sales and real rollouts.",
        bullets: [
          "RBAC + SSO-ready",
          "Audit trails & exports",
          "Data residency options",
        ],
      },
      infra: {
        label: "Full-Stack Infrastructure",
        title: "A platform, not a toy",
        body:
          "Run agents close to your code and tooling with secure sandboxes, reproducible environments, and reliable observability.",
        bullets: [
          "Isolated runtimes",
          "Build + deploy pipelines",
          "Logs, traces, and artifacts",
        ],
      },
      design: {
        label: "Design Controls",
        title: "Design you can ship",
        body:
          "Keep product quality high with design tokens, component governance, and reviewable UI diffs—so the agent stays on-brand.",
        bullets: [
          "Token-aware edits",
          "Component constraints",
          "Accessible defaults",
        ],
      },
    },
    proof: {
      title: "Built for developers. Trusted by teams.",
      subtitle:
        "A polished developer experience with the controls procurement asks for. Start small, expand safely.",
    },
    pricing: {
      title: "Pricing that scales from prototype to enterprise",
      subtitle: "Choose a tier, then add seats as you grow. Annual discounts available.",
      monthly: "Monthly",
      annual: "Annual (-20%)",
      tiers: {
        starter: {
          name: "Starter",
          price: "$29",
          unit: "/seat/mo",
          desc: "For founders and small dev teams shipping fast.",
          features: [
            "Agent Chat + repo context",
            "Workflow templates",
            "Basic audit logs",
            "Community support",
          ],
          cta: "Start trial",
        },
        team: {
          name: "Team",
          price: "$79",
          unit: "/seat/mo",
          desc: "For product teams that need guardrails.",
          featured: true,
          features: [
            "Reflection loop testing",
            "Policy gates for workflows",
            "SAML/SSO-ready (beta)",
            "Advanced analytics",
          ],
          cta: "Request demo",
        },
        enterprise: {
          name: "Enterprise",
          price: "Custom",
          unit: "",
          desc: "For regulated orgs and high-security environments.",
          features: [
            "Private deployments",
            "Custom data residency",
            "Dedicated success + SLA",
            "Security reviews & onboarding",
          ],
          cta: "Talk to sales",
        },
      },
      note:
        "Prices shown are illustrative for this prototype. In a real product, connect billing to your plan configuration.",
    },
    testimonials: {
      title: "What teams say",
      items: [
        {
          quote:
            "We cut release toil in half. The agent handles migrations + test fixes while reviewers focus on product logic.",
          name: "Lead Engineer",
          org: "Fintech (Series B)",
        },
        {
          quote:
            "The audit trail is the difference-maker. Security finally has answers, and developers still move fast.",
          name: "Security Manager",
          org: "Healthcare SaaS",
        },
        {
          quote:
            "The UI is built for engineers: diffs, artifacts, logs. It feels like an IDE had a governance layer.",
          name: "VP Engineering",
          org: "B2B Platform",
        },
      ],
    },
    faq: {
      title: "FAQ",
      items: [
        {
          q: "Is Agent 3 safe to run on production repos?",
          a: "Yes—when configured with policy gates, approvals, and workspace boundaries. You control what it can change and when.",
        },
        {
          q: "Does it write code without review?",
          a: "You choose the level of autonomy: suggestion-only, PR-ready diffs, or approved workflow execution.",
        },
        {
          q: "Can we keep data private?",
          a: "Enterprise tier supports private deployments, data residency options, and controlled integrations. This prototype shows the UI/UX only.",
        },
        {
          q: "What languages and stacks are supported?",
          a: "Modern web stacks first (TypeScript/React/Node), with extensible runners for other languages. Customize templates per team.",
        },
      ],
    },
    footer: {
      headline: "Ready to see Agent 3 in your workflow?",
      sub: "Get a tailored walkthrough for your stack and security requirements.",
      email: "Work email",
      cta: "Request demo",
      fine:
        "© " + new Date().getFullYear() + " Agent 3 Platform. All rights reserved.",
    },
    demo: {
      title: "Live preview",
      tabs: {
        chat: "Agent Chat",
        workflow: "Workflow",
        controls: "Controls",
      },
      chat: {
        you: "You",
        agent: "Agent 3",
      },
    },
  },
  vi: {
    nav: {
      product: "Sản phẩm",
      pricing: "Bảng giá",
      security: "Bảo mật",
      faq: "Hỏi đáp",
      cta: "Đặt lịch demo",
      toggle: "EN",
    },
    hero: {
      badge: "Tác nhân tự hành cho đội ngũ kỹ sư",
      titleA: "Ra mắt",
      titleB: "phần mềm chất lượng—",
      titleC: "liên tục.",
      subtitle:
        "Agent 3 chạy vòng phản tư: lập kế hoạch, kiểm thử, tự sửa lỗi và cải thiện ứng dụng phía sau—giúp đội ngũ tập trung vào roadmap thay vì lỗi hồi quy.",
      quote:
        "Agent 3 hiện đã tự kiểm thử và tự sửa code, liên tục cải thiện ứng dụng của bạn phía sau thông qua một vòng phản tư.",
      primary: "Xem demo cho doanh nghiệp",
      secondary: "Xem walkthrough 90 giây",
      trust: "Kiểm soát sẵn sàng SOC2 • Workspace riêng • Nhật ký audit",
    },
    highlights: {
      title: "Mọi thứ bạn cần để triển khai một đồng đội kỹ sư tự hành",
      subtitle:
        "Agent Chat cho ý định → Workflows để thực thi → Enterprise Controls để quản trị — tất cả trên nền tảng full-stack.",
    },
    modules: {
      chat: {
        label: "Agent Chat",
        title: "Từ prompt đến kế hoạch—không mất ngữ cảnh",
        body:
          "Gộp code, ảnh chụp màn hình và kiến trúc vào một luồng. Agent 3 làm rõ yêu cầu, đề xuất thay đổi dạng diff và lưu nhật ký quyết định có thể truy vết.",
        bullets: [
          "Bản đồ repo theo ngữ cảnh",
          "Trả lời ưu tiên diff",
          "Phê duyệt theo luồng",
        ],
      },
      workflows: {
        label: "Tự động hóa Workflow",
        title: "Tự động hóa việc lặp lại khi phát hành",
        body:
          "Biến việc kỹ thuật lặp lại thành workflow an toàn, có thể audit—tests, migrations, triển khai, playbook sự cố.",
        bullets: [
          "Trigger + lịch chạy",
          "Preview theo nhánh",
          "Cổng kiểm soát theo chính sách",
        ],
      },
      enterprise: {
        label: "Kiểm soát Doanh nghiệp",
        title: "Quản trị mà đội bảo mật cũng hài lòng",
        body:
          "RBAC, audit trail, cô lập secrets và ranh giới workspace—phù hợp bán hàng enterprise sớm và triển khai thật.",
        bullets: [
          "RBAC + sẵn sàng SSO",
          "Audit trail & xuất dữ liệu",
          "Tùy chọn vị trí dữ liệu",
        ],
      },
      infra: {
        label: "Hạ tầng Full-Stack",
        title: "Nền tảng, không phải đồ chơi",
        body:
          "Chạy agent gần code/tooling với sandbox an toàn, môi trường tái lập và quan sát ổn định.",
        bullets: [
          "Runtime cô lập",
          "Pipeline build + deploy",
          "Logs, traces, artifacts",
        ],
      },
      design: {
        label: "Kiểm soát Thiết kế",
        title: "Thiết kế có thể ship",
        body:
          "Giữ chất lượng sản phẩm với design tokens, quản trị component và UI diff có thể review—để agent luôn đúng brand.",
        bullets: [
          "Chỉnh sửa theo token",
          "Ràng buộc theo component",
          "Mặc định dễ truy cập",
        ],
      },
    },
    proof: {
      title: "Dành cho dev. Được tin bởi đội ngũ.",
      subtitle:
        "Trải nghiệm dev mượt, cộng thêm kiểm soát mà procurement cần. Bắt đầu nhỏ, mở rộng an toàn.",
    },
    pricing: {
      title: "Bảng giá mở rộng từ prototype đến enterprise",
      subtitle: "Chọn gói, sau đó thêm seat khi tăng trưởng. Có giảm giá theo năm.",
      monthly: "Theo tháng",
      annual: "Theo năm (-20%)",
      tiers: {
        starter: {
          name: "Starter",
          price: "$29",
          unit: "/seat/tháng",
          desc: "Cho founder và team nhỏ cần ship nhanh.",
          features: [
            "Agent Chat + ngữ cảnh repo",
            "Workflow template",
            "Audit log cơ bản",
            "Hỗ trợ cộng đồng",
          ],
          cta: "Dùng thử",
        },
        team: {
          name: "Team",
          price: "$79",
          unit: "/seat/tháng",
          desc: "Cho team sản phẩm cần guardrails.",
          featured: true,
          features: [
            "Reflection loop tự test",
            "Policy gate cho workflow",
            "SAML/SSO (beta)",
            "Phân tích nâng cao",
          ],
          cta: "Đặt lịch demo",
        },
        enterprise: {
          name: "Enterprise",
          price: "Tùy chỉnh",
          unit: "",
          desc: "Cho tổ chức có yêu cầu bảo mật cao.",
          features: [
            "Triển khai private",
            "Vị trí dữ liệu tùy chọn",
            "CSM + SLA",
            "Onboarding & review bảo mật",
          ],
          cta: "Trao đổi sales",
        },
      },
      note:
        "Giá hiển thị mang tính minh họa cho prototype. Sản phẩm thật sẽ kết nối billing theo cấu hình gói.",
    },
    testimonials: {
      title: "Khách hàng nói gì",
      items: [
        {
          quote:
            "Giảm một nửa công việc lặp lại khi release. Agent xử lý migration + sửa test, reviewer tập trung logic sản phẩm.",
          name: "Lead Engineer",
          org: "Fintech (Series B)",
        },
        {
          quote:
            "Audit trail là điểm khác biệt. Bảo mật có câu trả lời, dev vẫn chạy nhanh.",
          name: "Security Manager",
          org: "Healthcare SaaS",
        },
        {
          quote:
            "UI đúng kiểu dev: diff, artifacts, logs. Giống IDE có thêm lớp governance.",
          name: "VP Engineering",
          org: "B2B Platform",
        },
      ],
    },
    faq: {
      title: "Hỏi đáp",
      items: [
        {
          q: "Agent 3 có an toàn khi chạy trên repo production không?",
          a: "Có—khi cấu hình policy gate, phê duyệt và ranh giới workspace. Bạn kiểm soát agent được phép thay đổi gì và khi nào.",
        },
        {
          q: "Agent có tự viết code mà không review không?",
          a: "Bạn chọn mức tự hành: chỉ gợi ý, tạo diff sẵn PR, hoặc thực thi workflow sau khi được duyệt.",
        },
        {
          q: "Có thể giữ dữ liệu riêng tư không?",
          a: "Gói Enterprise hỗ trợ private deployment, tùy chọn vị trí dữ liệu và tích hợp có kiểm soát. Prototype này chỉ thể hiện UI/UX.",
        },
        {
          q: "Hỗ trợ những ngôn ngữ/stack nào?",
          a: "Ưu tiên web stack hiện đại (TypeScript/React/Node), và có runner mở rộng cho ngôn ngữ khác. Tùy biến template theo team.",
        },
      ],
    },
    footer: {
      headline: "Sẵn sàng xem Agent 3 trong workflow của bạn?",
      sub: "Nhận walkthrough phù hợp stack và yêu cầu bảo mật của bạn.",
      email: "Email công ty",
      cta: "Đặt lịch demo",
      fine:
        "© " + new Date().getFullYear() + " Agent 3 Platform. All rights reserved.",
    },
    demo: {
      title: "Xem trước",
      tabs: {
        chat: "Agent Chat",
        workflow: "Workflow",
        controls: "Controls",
      },
      chat: {
        you: "Bạn",
        agent: "Agent 3",
      },
    },
  },
} satisfies Record<Locale, any>;

function GlowPill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/[0.04] px-3 py-1 text-xs text-muted-foreground shadow-sm",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      <span className="mono-ui">{children}</span>
    </span>
  );
}

function SectionTitle({
  kicker,
  title,
  subtitle,
  testId,
}: {
  kicker?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  testId: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {kicker ? (
        <div className="mb-3 flex items-center justify-center" data-testid={`${testId}-kicker`}>
          {kicker}
        </div>
      ) : null}
      <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl" data-testid={`${testId}-title`}>
        {title}
      </h2>
      {subtitle ? (
        <p
          className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
          data-testid={`${testId}-subtitle`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function Divider() {
  return <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />;
}

function CodeChip({ icon: Icon, label, value, testId }: { icon: any; label: string; value: string; testId: string }) {
  return (
    <div
      className="glass hover-elevate group flex items-center justify-between gap-4 rounded-xl px-4 py-3"
      data-testid={testId}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04] ring-1 ring-white/10">
          <Icon className="h-4 w-4 text-primary" strokeWidth={2} />
        </div>
        <div className="min-w-0">
          <div className="mono-ui text-xs text-muted-foreground">{label}</div>
          <div className="truncate text-sm font-medium">{value}</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="mono-ui hidden rounded-md bg-white/[0.04] px-2 py-1 text-[11px] text-muted-foreground ring-1 ring-white/10 sm:inline">
          ⌘K
        </span>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  body,
  bullets,
  label,
  testId,
}: {
  icon: any;
  title: string;
  body: string;
  bullets: string[];
  label: string;
  testId: string;
}) {
  return (
    <div className="glass group relative overflow-hidden rounded-2xl p-6" data-testid={testId}>
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -top-24 left-1/2 h-64 w-[34rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-28 left-1/3 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <Badge
            className="border-border/70 bg-white/[0.03] text-muted-foreground"
            data-testid={`${testId}-badge`}
            variant="outline"
          >
            {label}
          </Badge>
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
            <Icon className="h-5 w-5 text-primary" strokeWidth={2} />
          </div>
        </div>
        <h3 className="text-pretty text-lg font-semibold tracking-tight" data-testid={`${testId}-title`}>
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid={`${testId}-body`}>
          {body}
        </p>
        <ul className="mt-4 space-y-2">
          {bullets.map((b, i) => (
            <li key={b} className="flex items-start gap-2 text-sm" data-testid={`${testId}-bullet-${i}`}>
              <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-md bg-white/[0.04] ring-1 ring-white/10">
                <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.5} />
              </span>
              <span className="text-muted-foreground">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PricingCard({
  name,
  price,
  unit,
  desc,
  features,
  featured,
  cta,
  testId,
}: {
  name: string;
  price: string;
  unit: string;
  desc: string;
  features: string[];
  featured?: boolean;
  cta: string;
  testId: string;
}) {
  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-2xl p-6",
        featured ? "shadow-glow ring-1 ring-primary/30" : "ring-1 ring-white/6",
      )}
      data-testid={testId}
    >
      {featured ? (
        <div className="absolute right-5 top-5" data-testid={`${testId}-featured`}>
          <Badge className="border-primary/30 bg-primary/10 text-primary" variant="outline">
            Most popular
          </Badge>
        </div>
      ) : null}
      <div className="flex items-center justify-between">
        <div>
          <div className="mono-ui text-xs text-muted-foreground" data-testid={`${testId}-kicker`}>
            {name}
          </div>
          <div className="mt-2 text-3xl font-semibold tracking-tight" data-testid={`${testId}-price`}>
            {price}
            {unit ? <span className="ml-1 text-sm text-muted-foreground">{unit}</span> : null}
          </div>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
          <BadgeCheck className="h-5 w-5 text-primary" strokeWidth={2} />
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground" data-testid={`${testId}-desc`}>
        {desc}
      </p>
      <Separator className="my-5 bg-white/10" />
      <ul className="space-y-2">
        {features.map((f, idx) => (
          <li className="flex items-start gap-2 text-sm" key={f} data-testid={`${testId}-feature-${idx}`}>
            <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-md bg-white/[0.04] ring-1 ring-white/10">
              <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.5} />
            </span>
            <span className="text-muted-foreground">{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <Button
          className={cn(
            "w-full",
            featured
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-white/[0.06] text-foreground hover:bg-white/[0.09]",
          )}
          data-testid={`${testId}-cta`}
          variant={featured ? "default" : "secondary"}
        >
          {cta}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function ChatBubble({
  side,
  label,
  text,
  testId,
}: {
  side: "left" | "right";
  label: string;
  text: string;
  testId: string;
}) {
  const isRight = side === "right";
  return (
    <div className={cn("flex", isRight ? "justify-end" : "justify-start")} data-testid={testId}>
      <div
        className={cn(
          "max-w-[520px] rounded-2xl border px-4 py-3 text-sm leading-relaxed",
          isRight
            ? "border-primary/25 bg-primary/10 text-foreground"
            : "border-white/10 bg-white/[0.04] text-muted-foreground",
        )}
      >
        <div className="mono-ui mb-2 text-[11px] text-muted-foreground" data-testid={`${testId}-label`}>
          {label}
        </div>
        <div data-testid={`${testId}-text`}>{text}</div>
      </div>
    </div>
  );
}

function MiniTerminal({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [copied, setCopied] = useState(false);

  const cmd = "agent3 run --workflow release-guardian --repo org/app";

  return (
    <div className="glass overflow-hidden rounded-2xl" data-testid="card-terminal">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" strokeWidth={2} />
          <div className="mono-ui text-xs text-muted-foreground" data-testid="text-terminal-title">
            {locale === "en" ? "Autonomy" : "Tự hành"}
          </div>
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="h-8 px-2 text-muted-foreground hover:bg-white/[0.06] hover:text-foreground"
          onClick={async () => {
            await navigator.clipboard.writeText(cmd);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1200);
          }}
          data-testid="button-copy-command"
        >
          <Copy className="mr-2 h-4 w-4" />
          {copied ? (locale === "en" ? "Copied" : "Đã copy") : "Copy"}
        </Button>
      </div>
      <div className="p-4">
        <div className="mono-ui rounded-xl bg-black/40 p-4 text-xs text-foreground ring-1 ring-white/10" data-testid="code-command">
          <span className="text-muted-foreground">$ </span>
          {cmd}
        </div>
        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
          <div className="flex items-start gap-2" data-testid="text-terminal-line-0">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
            <span>
              {locale === "en"
                ? "Runs tests → fixes failures → opens reviewable diffs"
                : "Chạy tests → tự sửa lỗi → tạo diff có thể review"}
            </span>
          </div>
          <div className="flex items-start gap-2" data-testid="text-terminal-line-1">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
            <span>
              {locale === "en"
                ? "Policies ensure every change is gated"
                : "Chính sách đảm bảo mọi thay đổi đều qua cổng kiểm soát"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = copy[locale];

  const [annual, setAnnual] = useState(true);

  const prices = useMemo(() => {
    const mult = annual ? 0.8 : 1;
    const starter = Math.round(29 * mult);
    const team = Math.round(79 * mult);
    return {
      starter: `$${starter}`,
      team: `$${team}`,
    };
  }, [annual]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="noise">
        <div className="grid-fade absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />
        <header className="sticky top-0 z-50 border-b border-white/8 bg-background/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <a
              href="#top"
              className="group inline-flex items-center gap-2"
              data-testid="link-home"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10 shadow-sm">
                <Bot className="h-5 w-5 text-primary" strokeWidth={2} />
              </span>
              <span className="mono-ui text-sm font-semibold tracking-tight">Agent 3</span>
              <span className="hidden text-sm text-muted-foreground sm:inline">AI Agent Platform</span>
            </a>

            <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
              <a
                href="#product"
                className="text-sm text-muted-foreground transition hover:text-foreground"
                data-testid="link-nav-product"
              >
                {t.nav.product}
              </a>
              <a
                href="#pricing"
                className="text-sm text-muted-foreground transition hover:text-foreground"
                data-testid="link-nav-pricing"
              >
                {t.nav.pricing}
              </a>
              <a
                href="#security"
                className="text-sm text-muted-foreground transition hover:text-foreground"
                data-testid="link-nav-security"
              >
                {t.nav.security}
              </a>
              <a
                href="#faq"
                className="text-sm text-muted-foreground transition hover:text-foreground"
                data-testid="link-nav-faq"
              >
                {t.nav.faq}
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                className="h-9 px-3 text-muted-foreground hover:bg-white/[0.06] hover:text-foreground"
                onClick={() => setLocale((p) => (p === "en" ? "vi" : "en"))}
                data-testid="button-toggle-locale"
              >
                <Globe className="mr-2 h-4 w-4" />
                {t.nav.toggle}
              </Button>
              <Button
                className="h-9 bg-primary text-primary-foreground hover:bg-primary/90"
                data-testid="button-nav-cta"
              >
                {t.nav.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>

        <main id="top">
          <section className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 sm:pt-20">
            <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3" data-testid="section-hero-badges">
                  <GlowPill>{t.hero.badge}</GlowPill>
                  <Badge
                    variant="outline"
                    className="border-border/70 bg-white/[0.03] text-muted-foreground"
                    data-testid="badge-soc2"
                  >
                    <ShieldCheck className="mr-2 h-3.5 w-3.5" />
                    SOC2-ready
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-border/70 bg-white/[0.03] text-muted-foreground"
                    data-testid="badge-onprem"
                  >
                    <Server className="mr-2 h-3.5 w-3.5" />
                    Private
                  </Badge>
                </div>

                <h1
                  className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl"
                  data-testid="text-hero-title"
                >
                  <span className="text-gradient">{t.hero.titleA}</span> {t.hero.titleB}
                  <span className="text-gradient"> {t.hero.titleC}</span>
                </h1>

                <p
                  className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
                  data-testid="text-hero-subtitle"
                >
                  {t.hero.subtitle}
                </p>

                <div className="mt-6 glass rounded-2xl p-5" data-testid="card-hero-quote">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 grid h-8 w-8 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="mono-ui text-xs text-muted-foreground" data-testid="text-hero-quote-label">
                        {locale === "en" ? "Quote" : "Trích dẫn"}
                      </div>
                      <div className="mt-2 text-sm leading-relaxed" data-testid="text-hero-quote">
                        “{t.hero.quote}”
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    className="h-11 bg-primary text-primary-foreground hover:bg-primary/90"
                    data-testid="button-hero-primary"
                  >
                    {t.hero.primary}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    variant="secondary"
                    className="h-11 bg-white/[0.06] text-foreground hover:bg-white/[0.09]"
                    data-testid="button-hero-secondary"
                  >
                    <Play className="mr-2 h-4 w-4" />
                    {t.hero.secondary}
                  </Button>
                </div>

                <div className="mt-5 text-sm text-muted-foreground" data-testid="text-hero-trust">
                  {t.hero.trust}
                </div>
              </div>

              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="grid gap-3"
                >
                  <CodeChip icon={Command} label="Command" value="Ship with a reflection loop" testId="chip-command" />
                  <CodeChip icon={GitBranch} label="Branch" value="agent3/reflection-loop" testId="chip-branch" />
                  <CodeChip icon={ScanEye} label="Review" value="Diffs + artifacts + logs" testId="chip-review" />
                </motion.div>

                <MiniTerminal locale={locale} />

                <div className="glass rounded-2xl p-5" data-testid="card-metrics">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: locale === "en" ? "Avg. fix" : "Sửa lỗi", value: "4.2m" },
                      { label: locale === "en" ? "Pass rate" : "Tỉ lệ pass", value: "93%" },
                      { label: locale === "en" ? "Audit events" : "Audit", value: "12k" },
                    ].map((m, idx) => (
                      <div
                        key={m.label}
                        className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10"
                        data-testid={`metric-${idx}`}
                      >
                        <div className="mono-ui text-[11px] text-muted-foreground" data-testid={`metric-label-${idx}`}>
                          {m.label}
                        </div>
                        <div className="mt-2 text-xl font-semibold tracking-tight" data-testid={`metric-value-${idx}`}>
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Divider />

          <section id="product" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <SectionTitle
              testId="section-product"
              kicker={
                <Badge
                  className="border-border/70 bg-white/[0.03] text-muted-foreground"
                  variant="outline"
                  data-testid="badge-product"
                >
                  <Braces className="mr-2 h-4 w-4" />
                  Platform
                </Badge>
              }
              title={t.highlights.title}
              subtitle={t.highlights.subtitle}
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              <FeatureCard
                icon={Bot}
                label={t.modules.chat.label}
                title={t.modules.chat.title}
                body={t.modules.chat.body}
                bullets={t.modules.chat.bullets}
                testId="card-feature-chat"
              />
              <FeatureCard
                icon={Workflow}
                label={t.modules.workflows.label}
                title={t.modules.workflows.title}
                body={t.modules.workflows.body}
                bullets={t.modules.workflows.bullets}
                testId="card-feature-workflows"
              />
              <FeatureCard
                icon={Building2}
                label={t.modules.enterprise.label}
                title={t.modules.enterprise.title}
                body={t.modules.enterprise.body}
                bullets={t.modules.enterprise.bullets}
                testId="card-feature-enterprise"
              />
              <FeatureCard
                icon={Cpu}
                label={t.modules.infra.label}
                title={t.modules.infra.title}
                body={t.modules.infra.body}
                bullets={t.modules.infra.bullets}
                testId="card-feature-infra"
              />
            </div>

            <div className="mt-4">
              <FeatureCard
                icon={Paintbrush}
                label={t.modules.design.label}
                title={t.modules.design.title}
                body={t.modules.design.body}
                bullets={t.modules.design.bullets}
                testId="card-feature-design"
              />
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              <div className="glass rounded-2xl p-6" data-testid="card-proof-1">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                    <Lock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold" data-testid="text-proof-1-title">
                      {locale === "en" ? "Enterprise governance" : "Quản trị enterprise"}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid="text-proof-1-body">
                      {locale === "en"
                        ? "RBAC, audit exports, and policy-driven approvals"
                        : "RBAC, xuất audit, và phê duyệt theo chính sách"}
                    </div>
                  </div>
                </div>
              </div>
              <div className="glass rounded-2xl p-6" data-testid="card-proof-2">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                    <Layers className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold" data-testid="text-proof-2-title">
                      {locale === "en" ? "Full-stack infra" : "Hạ tầng full-stack"}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid="text-proof-2-body">
                      {locale === "en"
                        ? "Reproducible runtimes and secure sandboxes"
                        : "Runtime tái lập và sandbox an toàn"}
                    </div>
                  </div>
                </div>
              </div>
              <div className="glass rounded-2xl p-6" data-testid="card-proof-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                    <Paintbrush className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold" data-testid="text-proof-3-title">
                      {locale === "en" ? "Design controls" : "Kiểm soát thiết kế"}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid="text-proof-3-body">
                      {locale === "en" ? "Tokens + constraints keep quality high" : "Tokens + ràng buộc giữ chất lượng"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Divider />

          <section id="security" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <SectionTitle
              testId="section-security"
              kicker={
                <Badge
                  className="border-border/70 bg-white/[0.03] text-muted-foreground"
                  variant="outline"
                  data-testid="badge-security"
                >
                  <ShieldCheck className="mr-2 h-4 w-4" />
                  Security
                </Badge>
              }
              title={t.proof.title}
              subtitle={t.proof.subtitle}
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              <div className="glass rounded-2xl p-6" data-testid="card-security-left">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold" data-testid="text-security-left-title">
                      {locale === "en" ? "Policy-first autonomy" : "Tự hành theo chính sách"}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid="text-security-left-sub">
                      {locale === "en"
                        ? "Every workflow step can require human approval and produces an audit record."
                        : "Mỗi bước workflow có thể yêu cầu phê duyệt và tạo audit record."}
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[{
                    icon: Lock,
                    label: locale === "en" ? "Secret isolation" : "Cô lập secrets",
                    value: locale === "en" ? "Per-workspace boundary" : "Theo workspace",
                  },
                  {
                    icon: Building2,
                    label: locale === "en" ? "Admin controls" : "Kiểm soát admin",
                    value: locale === "en" ? "RBAC + exports" : "RBAC + export",
                  },
                  {
                    icon: Server,
                    label: locale === "en" ? "Private deploy" : "Deploy riêng",
                    value: locale === "en" ? "VPC / on‑prem" : "VPC / on‑prem",
                  },
                  {
                    icon: ScanEye,
                    label: locale === "en" ? "Audit trails" : "Audit trails",
                    value: locale === "en" ? "Diffs + artifacts" : "Diffs + artifacts",
                  }].map((x, i) => (
                    <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10" key={x.label} data-testid={`security-chip-${i}`}>
                      <div className="flex items-center gap-2">
                        <x.icon className="h-4 w-4 text-primary" />
                        <div className="mono-ui text-[11px] text-muted-foreground" data-testid={`security-chip-label-${i}`}>
                          {x.label}
                        </div>
                      </div>
                      <div className="mt-2 text-sm font-medium" data-testid={`security-chip-value-${i}`}>{x.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6" data-testid="card-security-right">
                <Tabs defaultValue="chat" className="w-full">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="mono-ui text-xs text-muted-foreground" data-testid="text-demo-title">
                        {t.demo.title}
                      </div>
                      <div className="mt-2 text-lg font-semibold" data-testid="text-demo-headline">
                        {locale === "en" ? "A dev-first interface" : "Giao diện ưu tiên dev"}
                      </div>
                    </div>
                    <TabsList className="bg-white/[0.04]" data-testid="tabs-demo">
                      <TabsTrigger value="chat" data-testid="tab-chat">
                        {t.demo.tabs.chat}
                      </TabsTrigger>
                      <TabsTrigger value="workflow" data-testid="tab-workflow">
                        {t.demo.tabs.workflow}
                      </TabsTrigger>
                      <TabsTrigger value="controls" data-testid="tab-controls">
                        {t.demo.tabs.controls}
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="chat" className="mt-5">
                    <div className="space-y-3" data-testid="panel-chat">
                      <ChatBubble
                        side="right"
                        label={t.demo.chat.you}
                        text={
                          locale === "en"
                            ? "Add a policy gate so the agent can’t merge if tests fail."
                            : "Thêm policy gate để agent không thể merge nếu test fail."
                        }
                        testId="bubble-you"
                      />
                      <ChatBubble
                        side="left"
                        label={t.demo.chat.agent}
                        text={
                          locale === "en"
                            ? "Done. I added a required workflow step: run unit + integration tests, upload artifacts, then request approval. Here’s the diff."
                            : "Xong. Tôi thêm bước bắt buộc: chạy unit + integration tests, upload artifacts, rồi yêu cầu phê duyệt. Đây là diff." 
                        }
                        testId="bubble-agent"
                      />
                      <div className="glass rounded-2xl p-4" data-testid="card-diff">
                        <div className="flex items-center justify-between">
                          <div className="mono-ui text-xs text-muted-foreground" data-testid="text-diff-title">
                            diff • workflows/release-guardian.yml
                          </div>
                          <Badge
                            variant="outline"
                            className="border-primary/30 bg-primary/10 text-primary"
                            data-testid="badge-diff-status"
                          >
                            approved
                          </Badge>
                        </div>
                        <div className="mt-3 rounded-xl bg-black/40 p-4 ring-1 ring-white/10" data-testid="code-diff">
                          <pre className="mono-ui whitespace-pre-wrap text-[11px] leading-relaxed text-foreground">
{`+ steps:
+  - run: npm test
+  - upload: artifacts/test-report.xml
+  - gate: approval(required: true)
+  - run: npm run deploy`}</pre>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="workflow" className="mt-5">
                    <div className="space-y-3" data-testid="panel-workflow">
                      {[{
                        icon: Workflow,
                        title: locale === "en" ? "Release Guardian" : "Release Guardian",
                        desc: locale === "en" ? "Runs tests, fixes failures, then requests approval." : "Chạy tests, tự sửa lỗi, rồi yêu cầu phê duyệt.",
                        status: "running",
                      },
                      {
                        icon: Code2,
                        title: locale === "en" ? "Refactor Sweep" : "Refactor Sweep",
                        desc: locale === "en" ? "Improves naming, removes dead code, updates docs." : "Cải thiện naming, bỏ code thừa, cập nhật docs.",
                        status: "queued",
                      },
                      {
                        icon: Rocket,
                        title: locale === "en" ? "Deploy Preview" : "Deploy Preview",
                        desc: locale === "en" ? "Builds and deploys a branch preview environment." : "Build và deploy môi trường preview theo nhánh.",
                        status: "idle",
                      }].map((w, idx) => (
                        <div className="glass hover-elevate rounded-2xl p-5" key={w.title} data-testid={`workflow-${idx}`}>
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3">
                              <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                                <w.icon className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold" data-testid={`workflow-title-${idx}`}>{w.title}</div>
                                <div className="mt-1 text-sm text-muted-foreground" data-testid={`workflow-desc-${idx}`}>{w.desc}</div>
                              </div>
                            </div>
                            <Badge
                              variant="outline"
                              className={cn(
                                "border-white/10 bg-white/[0.03] text-muted-foreground",
                                w.status === "running" && "border-primary/30 bg-primary/10 text-primary",
                              )}
                              data-testid={`workflow-status-${idx}`}
                            >
                              {w.status}
                            </Badge>
                          </div>
                          {w.status === "running" ? (
                            <div className="mt-4 rounded-xl bg-black/40 p-4 ring-1 ring-white/10" data-testid={`workflow-log-${idx}`}>
                              <pre className="mono-ui text-[11px] leading-relaxed text-foreground/90 whitespace-pre-wrap">{locale === "en"
                                ? "✓ tests: 214 passed\n✓ lint: clean\n✓ fix: updated retry/backoff\n→ awaiting approval"
                                : "✓ tests: 214 passed\n✓ lint: clean\n✓ fix: cập nhật retry/backoff\n→ chờ phê duyệt"}</pre>
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="controls" className="mt-5">
                    <div className="glass rounded-2xl p-5" data-testid="panel-controls">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-sm font-semibold" data-testid="text-controls-title">
                            {locale === "en" ? "Enterprise controls" : "Kiểm soát enterprise"}
                          </div>
                          <div className="mt-1 text-sm text-muted-foreground" data-testid="text-controls-desc">
                            {locale === "en"
                              ? "Lock down autonomy with policy gates and audit exports."
                              : "Khóa mức tự hành bằng policy gate và xuất audit."}
                          </div>
                        </div>
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] ring-1 ring-white/10">
                          <ShieldCheck className="h-5 w-5 text-primary" />
                        </div>
                      </div>

                      <div className="mt-5 grid gap-3">
                        {[{
                          icon: ShieldCheck,
                          label: locale === "en" ? "Require approvals" : "Yêu cầu phê duyệt",
                          value: true,
                        },
                        {
                          icon: Lock,
                          label: locale === "en" ? "Block secrets in diffs" : "Chặn secrets trong diff",
                          value: true,
                        },
                        {
                          icon: Braces,
                          label: locale === "en" ? "Restrict to approved modules" : "Giới hạn module",
                          value: false,
                        }].map((c, idx) => (
                          <div
                            className="flex items-center justify-between rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10"
                            key={c.label}
                            data-testid={`control-row-${idx}`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04] ring-1 ring-white/10">
                                <c.icon className="h-4 w-4 text-primary" />
                              </div>
                              <div className="text-sm" data-testid={`control-label-${idx}`}>{c.label}</div>
                            </div>
                            <Switch checked={c.value} data-testid={`control-switch-${idx}`} />
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10" data-testid="card-export">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="mono-ui text-xs text-muted-foreground" data-testid="text-export-label">
                              {locale === "en" ? "Audit export" : "Xuất audit"}
                            </div>
                            <div className="mt-1 text-sm" data-testid="text-export-value">CSV • JSON • SIEM</div>
                          </div>
                          <Button
                            variant="secondary"
                            className="bg-white/[0.06] hover:bg-white/[0.09]"
                            data-testid="button-export"
                          >
                            {locale === "en" ? "Export" : "Xuất"}
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </section>

          <Divider />

          <section id="pricing" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <SectionTitle
              testId="section-pricing"
              kicker={
                <Badge
                  className="border-border/70 bg-white/[0.03] text-muted-foreground"
                  variant="outline"
                  data-testid="badge-pricing"
                >
                  <Rocket className="mr-2 h-4 w-4" />
                  Pricing
                </Badge>
              }
              title={t.pricing.title}
              subtitle={t.pricing.subtitle}
            />

            <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-3 rounded-2xl bg-white/[0.03] p-3 ring-1 ring-white/10" data-testid="toggle-billing">
              <span className={cn("text-sm", !annual ? "text-foreground" : "text-muted-foreground")} data-testid="text-monthly">
                {t.pricing.monthly}
              </span>
              <Switch checked={annual} onCheckedChange={setAnnual} data-testid="switch-annual" />
              <span className={cn("text-sm", annual ? "text-foreground" : "text-muted-foreground")} data-testid="text-annual">
                {t.pricing.annual}
              </span>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              <PricingCard
                testId="price-starter"
                name={t.pricing.tiers.starter.name}
                price={prices.starter}
                unit={t.pricing.tiers.starter.unit}
                desc={t.pricing.tiers.starter.desc}
                features={t.pricing.tiers.starter.features}
                cta={t.pricing.tiers.starter.cta}
              />
              <PricingCard
                testId="price-team"
                name={t.pricing.tiers.team.name}
                price={prices.team}
                unit={t.pricing.tiers.team.unit}
                desc={t.pricing.tiers.team.desc}
                features={t.pricing.tiers.team.features}
                cta={t.pricing.tiers.team.cta}
                featured
              />
              <PricingCard
                testId="price-enterprise"
                name={t.pricing.tiers.enterprise.name}
                price={t.pricing.tiers.enterprise.price}
                unit={t.pricing.tiers.enterprise.unit}
                desc={t.pricing.tiers.enterprise.desc}
                features={t.pricing.tiers.enterprise.features}
                cta={t.pricing.tiers.enterprise.cta}
              />
            </div>

            <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-muted-foreground" data-testid="text-pricing-note">
              {t.pricing.note}
            </p>
          </section>

          <Divider />

          <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6" aria-label="Testimonials">
            <SectionTitle
              testId="section-testimonials"
              kicker={
                <Badge
                  className="border-border/70 bg-white/[0.03] text-muted-foreground"
                  variant="outline"
                  data-testid="badge-testimonials"
                >
                  <BadgeCheck className="mr-2 h-4 w-4" />
                  Proof
                </Badge>
              }
              title={t.testimonials.title}
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {t.testimonials.items.map((x: any, idx: number) => (
                <div className="glass rounded-2xl p-6" key={x.name} data-testid={`testimonial-${idx}`}>
                  <div className="mono-ui text-xs text-muted-foreground" data-testid={`testimonial-kicker-${idx}`}>
                    {locale === "en" ? "Customer" : "Khách hàng"}
                  </div>
                  <div className="mt-3 text-sm leading-relaxed" data-testid={`testimonial-quote-${idx}`}>
                    “{x.quote}”
                  </div>
                  <Separator className="my-5 bg-white/10" />
                  <div className="text-sm font-semibold" data-testid={`testimonial-name-${idx}`}>{x.name}</div>
                  <div className="text-sm text-muted-foreground" data-testid={`testimonial-org-${idx}`}>{x.org}</div>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          <section id="faq" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <SectionTitle
              testId="section-faq"
              kicker={
                <Badge
                  className="border-border/70 bg-white/[0.03] text-muted-foreground"
                  variant="outline"
                  data-testid="badge-faq"
                >
                  <ChevronDown className="mr-2 h-4 w-4" />
                  FAQ
                </Badge>
              }
              title={t.faq.title}
            />

            <div className="mx-auto mt-10 max-w-3xl">
              <Accordion type="single" collapsible className="w-full" data-testid="accordion-faq">
                {t.faq.items.map((item: any, idx: number) => (
                  <AccordionItem value={`item-${idx}`} key={item.q} data-testid={`faq-item-${idx}`}>
                    <AccordionTrigger data-testid={`faq-trigger-${idx}`}>{item.q}</AccordionTrigger>
                    <AccordionContent data-testid={`faq-content-${idx}`}>{item.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
            <div className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10" data-testid="card-cta">
              <div className="absolute -left-36 -top-36 h-72 w-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
              <div className="absolute -right-36 -bottom-36 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />

              <div className="relative grid gap-7 lg:grid-cols-[1fr_0.9fr] lg:items-center">
                <div>
                  <div className="flex items-center gap-2" data-testid="cta-kicker">
                    <span className="mono-ui rounded-full bg-white/[0.04] px-3 py-1 text-xs text-muted-foreground ring-1 ring-white/10">
                      {locale === "en" ? "Enterprise-ready" : "Sẵn sàng enterprise"}
                    </span>
                    <span className="mono-ui text-xs text-muted-foreground">•</span>
                    <span className="mono-ui text-xs text-muted-foreground">
                      {locale === "en" ? "No credit card" : "Không cần thẻ"}
                    </span>
                  </div>
                  <div className="mt-4 text-2xl font-semibold tracking-tight" data-testid="text-cta-title">
                    {t.footer.headline}
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground" data-testid="text-cta-sub">
                    {t.footer.sub}
                  </div>
                </div>

                <div className="rounded-2xl bg-black/30 p-4 ring-1 ring-white/10">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Input
                      placeholder={t.footer.email}
                      className="h-11 border-white/10 bg-white/[0.04]"
                      data-testid="input-email"
                    />
                    <Button
                      className="h-11 bg-primary text-primary-foreground hover:bg-primary/90"
                      data-testid="button-request-demo"
                    >
                      {t.footer.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                  <div className="mt-3 text-xs text-muted-foreground" data-testid="text-cta-fineprint">
                    {locale === "en"
                      ? "We’ll respond within 1 business day."
                      : "Chúng tôi sẽ phản hồi trong 1 ngày làm việc."}
                  </div>
                </div>
              </div>
            </div>

            <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-muted-foreground sm:flex-row">
              <div data-testid="text-footer-fine">{t.footer.fine}</div>
              <div className="flex items-center gap-3">
                <a
                  href="#pricing"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="link-footer-pricing"
                >
                  {t.nav.pricing}
                </a>
                <a
                  href="#security"
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="link-footer-security"
                >
                  {t.nav.security}
                </a>
                <a href="#faq" className="text-muted-foreground hover:text-foreground" data-testid="link-footer-faq">
                  {t.nav.faq}
                </a>
              </div>
            </footer>
          </section>
        </main>
      </div>

      <a
        href="#top"
        className="fixed bottom-5 right-5 glass hover-elevate rounded-full px-4 py-2 text-sm text-muted-foreground"
        data-testid="link-back-to-top"
      >
        {locale === "en" ? "Top" : "Lên đầu"}
        <ArrowRight className="ml-2 inline h-4 w-4 -rotate-90" />
      </a>
    </div>
  );
}
