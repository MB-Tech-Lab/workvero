import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MessageSquare,
  Users,
  Radio,
  Zap,
  CheckCircle,
  TrendingUp,
  Check,
  ListOrdered,
  MessageCircle,
  Workflow,
  Bot,
  Layers,
  MessagesSquare,
  Clock,
  Sparkles,
  GitBranch,
  Tag,
  ShieldCheck,
  Send,
  User,
  HelpCircle,
  Headphones,
  CheckSquare2,
  PhoneCall,
  Search,
  ChevronRight,
  Filter,
  Sliders,
  Play,
  Share2,
} from "lucide-react";
import { PlatformIcon } from "@/components/platform-icon";
import { Navbar } from "@/components/landing/navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 antialiased">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24 border-b border-slate-100 bg-gradient-to-b from-slate-50/80 via-white to-white">
        {/* Subtle background glow */}
        <div
          className="absolute -top-40 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl sm:-top-80"
          aria-hidden="true"
        >
          <div
            className="aspect-[1155/678] w-[68.4375rem] bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 opacity-40"
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Eyebrow */}
          <div className="mb-6 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/70 px-4 py-1.5 text-xs font-semibold tracking-wide uppercase text-indigo-700 shadow-sm backdrop-blur-xs">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
              Social Messaging, Automated
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            Turn conversations <br className="hidden sm:inline" />
            into <span className="text-indigo-600">customers.</span>
          </h1>

          {/* Supporting copy */}
          <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl leading-8 text-slate-600 font-normal">
            Workvero helps you automate conversations, capture leads, manage
            contacts, and follow up across WhatsApp and your social channels —
            without the repetitive work.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/30 active:scale-[0.99]"
            >
              <span>Start Automating</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#product"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900"
            >
              See Workvero in action
            </Link>
          </div>

          {/* Subtle platform line */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs font-medium text-slate-500">
            <span>WhatsApp</span>
            <span className="text-slate-300">•</span>
            <span>Instagram</span>
            <span className="text-slate-300">•</span>
            <span>Facebook</span>
            <span className="text-slate-300">•</span>
            <span>Telegram</span>
            <span className="text-slate-300">•</span>
            <span>X / Twitter</span>
            <span className="text-slate-300">•</span>
            <span>Reddit</span>
          </div>
        </div>

        {/* 3. Hero Product Visual - High Quality Flow Builder Dashboard Composition */}
        <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl border border-slate-200/80 bg-slate-900/5 p-2 sm:p-4 shadow-2xl backdrop-blur-xl ring-1 ring-slate-900/10">
            {/* Window header */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-rose-400"></div>
                  <div className="h-3 w-3 rounded-full bg-amber-400"></div>
                  <div className="h-3 w-3 rounded-full bg-emerald-400"></div>
                  <span className="ml-2 text-xs font-medium text-slate-500">
                    Lead Qualification & WhatsApp Routing Workflow
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 border border-emerald-200/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    Active
                  </span>
                  <div className="hidden sm:flex items-center gap-1 text-xs text-slate-400 bg-white border border-slate-200 rounded px-2 py-1">
                    <Workflow className="h-3 w-3 text-indigo-500" />
                    <span>Workvero Flow Engine</span>
                  </div>
                </div>
              </div>

              {/* Realistic Flow Canvas Visual */}
              <div
                className="relative min-h-[460px] p-6 sm:p-12 overflow-x-auto flex flex-col items-center justify-center bg-slate-50/60"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #cbd5e1 1.2px, transparent 1.2px)",
                  backgroundSize: "24px 24px",
                }}
              >
                {/* Node 1: Trigger */}
                <div className="w-64 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 rounded-t-xl bg-emerald-500 px-3 py-2 text-white">
                    <Zap className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Trigger
                    </span>
                  </div>
                  <div className="p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-900">
                        New Message
                      </span>
                      <PlatformIcon platform="whatsapp" size={16} />
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Matches keyword: <span className="font-semibold text-slate-700">&quot;pricing&quot;, &quot;demo&quot;, &quot;start&quot;</span>
                    </p>
                  </div>
                </div>

                {/* Connector */}
                <div className="h-8 w-0.5 bg-slate-300 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-indigo-500"></div>
                </div>

                {/* Node 2: AI Intent Detection */}
                <div className="w-64 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 rounded-t-xl bg-indigo-600 px-3 py-2 text-white">
                    <Bot className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      AI Intent
                    </span>
                  </div>
                  <div className="p-3.5">
                    <span className="text-sm font-semibold text-slate-900">
                      Detect Buying Intent
                    </span>
                    <p className="mt-1 text-xs text-slate-500">
                      Analyzes prospect inquiries & scores intent level
                    </p>
                  </div>
                </div>

                {/* Connector */}
                <div className="h-8 w-0.5 bg-slate-300 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-indigo-500"></div>
                </div>

                {/* Node 3: WhatsApp Action Reply */}
                <div className="w-64 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 rounded-t-xl bg-blue-600 px-3 py-2 text-white">
                    <MessageSquare className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Send WhatsApp Reply
                    </span>
                  </div>
                  <div className="p-3.5">
                    <span className="text-sm font-semibold text-slate-900">
                      Interactive Menu
                    </span>
                    <p className="mt-1 text-xs text-slate-500">
                      Sends Meta template with quick-reply buttons
                    </p>
                  </div>
                </div>

                {/* Connector */}
                <div className="h-8 w-0.5 bg-slate-300 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-indigo-500"></div>
                </div>

                {/* Node 4: Tag & Follow up */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="w-56 rounded-xl border border-slate-200 bg-white shadow-sm p-3">
                    <div className="flex items-center gap-2 text-amber-600 mb-1">
                      <Tag className="h-3.5 w-3.5" />
                      <span className="text-xs font-bold uppercase">Add Tag</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800">
                      Tag: <span className="text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">High Intent Lead</span>
                    </p>
                  </div>

                  <div className="w-56 rounded-xl border border-slate-200 bg-white shadow-sm p-3">
                    <div className="flex items-center gap-2 text-purple-600 mb-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span className="text-xs font-bold uppercase">Follow-up Delay</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800">
                      Wait 24 Hours → Trigger Sequence
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-100 bg-slate-50/50 px-6 py-3 text-xs text-slate-500 gap-2">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    Webhook Connected
                  </span>
                  <span>Meta Cloud API v21.0</span>
                </div>
                <div className="font-medium text-indigo-600">
                  Visual Flow Builder • Zero Code Required
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section: Problem */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Your customers are already talking to you.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Comments. DMs. WhatsApp messages. Questions. Leads. Follow-ups.
            </p>
            <p className="mt-2 text-base sm:text-lg font-medium text-slate-800">
              The problem isn&apos;t getting conversations started.
              <br className="hidden sm:inline" />
              The problem is keeping up with all of them.
            </p>
          </div>

          {/* Visual Channel Flow into Workvero */}
          <div className="mx-auto mt-16 max-w-4xl">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-10 shadow-sm">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex justify-center mb-2">
                    <PlatformIcon platform="instagram" size={24} />
                  </div>
                  <span className="text-xs font-semibold text-slate-800">Instagram DMs</span>
                  <p className="text-[11px] text-slate-500 mt-0.5">Post comments & stories</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex justify-center mb-2">
                    <PlatformIcon platform="whatsapp" size={24} />
                  </div>
                  <span className="text-xs font-semibold text-slate-800">WhatsApp</span>
                  <p className="text-[11px] text-slate-500 mt-0.5">Direct chat & inquiries</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex justify-center mb-2">
                    <PlatformIcon platform="facebook" size={24} />
                  </div>
                  <span className="text-xs font-semibold text-slate-800">Facebook</span>
                  <p className="text-[11px] text-slate-500 mt-0.5">Page messages & ads</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex justify-center mb-2">
                    <PlatformIcon platform="telegram" size={24} />
                  </div>
                  <span className="text-xs font-semibold text-slate-800">Telegram</span>
                  <p className="text-[11px] text-slate-500 mt-0.5">Channel subscribers</p>
                </div>
              </div>

              {/* Arrow Down */}
              <div className="my-6 flex justify-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 border border-indigo-200 text-indigo-600">
                  <ArrowRight className="h-5 w-5 rotate-90" />
                </div>
              </div>

              {/* Central Workvero Hub */}
              <div className="mx-auto max-w-md rounded-2xl border-2 border-indigo-600/30 bg-white p-6 text-center shadow-md">
                <div className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-1 text-sm font-bold text-white mb-2">
                  WORKVERO
                </div>
                <p className="text-xs text-slate-500">Central Social Messaging & Automation Workspace</p>

                <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs font-semibold text-slate-700">
                  <div className="rounded-lg bg-indigo-50 py-2 text-indigo-700">Automate</div>
                  <div className="rounded-lg bg-indigo-50 py-2 text-indigo-700">Organize</div>
                  <div className="rounded-lg bg-indigo-50 py-2 text-indigo-700">Respond</div>
                  <div className="rounded-lg bg-indigo-50 py-2 text-indigo-700">Follow up</div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-base font-bold text-slate-900">
                  Stop doing repetitive conversation work manually.
                </p>
              </div>

              {/* 4 Concise Benefits */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-slate-200/80">
                  <CheckCircle className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Automatically respond to common questions</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Never let a customer wait hours for standard pricing, availability, or links.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-slate-200/80">
                  <CheckCircle className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Capture and tag leads</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Collect emails, numbers, and preferences automatically directly in chat.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-slate-200/80">
                  <CheckCircle className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Trigger follow-ups</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Nurture interested prospects on auto-pilot when they don&apos;t complete a purchase.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl bg-white p-4 border border-slate-200/80">
                  <CheckCircle className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Keep customer history organized</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Have all previous chats, tags, and notes unified in one accessible place.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Section: Workvero Introduction */}
      <section id="product" className="py-20 lg:py-28 bg-slate-50/70 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              The Workvero Workspace
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              One workspace for every conversation.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Workvero brings messaging, automation, contacts, customer history,
              and workflows together so your business can spend less time managing
              messages and more time serving customers.
            </p>
          </div>

          {/* 4 Strong Visual Cards */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Automate */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-5">
                <Workflow className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">1. Automate</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Build workflows visually without writing code.
              </p>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
                Trigger based on keywords, comments, or button taps.
              </div>
            </div>

            {/* 2. Engage */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-5">
                <MessagesSquare className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">2. Engage</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Manage customer conversations through a unified Inbox.
              </p>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
                Reply manually or let flows handle conversations safely.
              </div>
            </div>

            {/* 3. Understand */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-5">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">3. Understand</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Keep contacts, tags, and interaction history together.
              </p>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
                See previous interactions before you respond.
              </div>
            </div>

            {/* 4. Convert */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600 mb-5">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">4. Convert</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Use automation, sequences, and AI to move conversations forward.
              </p>
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
                Nurture leads into loyal paying customers.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Section: WhatsApp (Deep-dive Showcase) */}
      <section className="py-20 lg:py-28 bg-slate-900 text-white overflow-hidden relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-400 mb-4">
                <PlatformIcon platform="whatsapp" size={16} />
                <span>Native Meta Integration</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your WhatsApp conversations shouldn&apos;t need constant babysitting.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                Connect your WhatsApp Business account through Meta and automate
                conversations directly inside Workvero.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Incoming messages</h4>
                    <p className="text-xs text-slate-400">Receive and reply in real-time.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Images and documents</h4>
                    <p className="text-xs text-slate-400">Support media files and receipts.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Message templates</h4>
                    <p className="text-xs text-slate-400">Sync approved Meta broadcast templates.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Buttons & Quick replies</h4>
                    <p className="text-xs text-slate-400">Interactive choices that guide users.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Automated replies</h4>
                    <p className="text-xs text-slate-400">Instant answers 24/7 without delays.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">Human handoff</h4>
                    <p className="text-xs text-slate-400">Take over any thread with one click.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Large Realistic WhatsApp UI */}
            <div className="relative">
              <div className="mx-auto max-w-sm rounded-3xl border border-slate-700 bg-slate-950 p-3 shadow-2xl ring-1 ring-white/10">
                {/* Phone screen mockup */}
                <div className="overflow-hidden rounded-2xl bg-[#0b141a] text-slate-100 flex flex-col h-[460px] border border-slate-800">
                  {/* WhatsApp App Header */}
                  <div className="flex items-center justify-between bg-[#202c33] px-4 py-3 border-b border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white font-semibold text-sm">
                        W
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#202c33]"></span>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white leading-tight">Workvero Support</h4>
                        <p className="text-[11px] text-emerald-400">Official Business Account</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-400">
                      <PhoneCall className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Chat Area */}
                  <div
                    className="flex-1 p-4 overflow-y-auto space-y-3"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, #1f2c34 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  >
                    {/* Date pill */}
                    <div className="flex justify-center">
                      <span className="rounded-md bg-[#182229] px-2.5 py-1 text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                        Today
                      </span>
                    </div>

                    {/* Customer message */}
                    <div className="flex justify-end">
                      <div className="max-w-[80%] rounded-xl rounded-tr-xs bg-[#005c4b] p-3 text-xs text-white shadow">
                        <p>Hi, I want to know the price.</p>
                        <span className="mt-1 block text-right text-[10px] text-emerald-200">10:42 AM</span>
                      </div>
                    </div>

                    {/* Workvero automated reply */}
                    <div className="flex justify-start">
                      <div className="max-w-[85%] rounded-xl rounded-tl-xs bg-[#202c33] p-3 text-xs text-slate-100 shadow border border-slate-700/50">
                        <p className="font-semibold text-emerald-400 mb-1 flex items-center gap-1">
                          <Bot className="h-3.5 w-3.5" /> Workvero Bot
                        </p>
                        <p>Hey! 👋</p>
                        <p className="mt-1">Our plans start at $5/month.</p>
                        <p className="mt-1">Would you like to learn more?</p>
                        <span className="mt-1 block text-right text-[10px] text-slate-400">10:42 AM</span>

                        {/* Interactive WhatsApp Buttons */}
                        <div className="mt-3 space-y-1.5 pt-2 border-t border-slate-700">
                          <div className="w-full rounded-lg bg-[#2a3942] py-1.5 text-center text-xs font-medium text-emerald-400 border border-slate-600/60 shadow-xs cursor-pointer hover:bg-[#32444f] transition">
                            View Pricing
                          </div>
                          <div className="w-full rounded-lg bg-[#2a3942] py-1.5 text-center text-xs font-medium text-emerald-400 border border-slate-600/60 shadow-xs cursor-pointer hover:bg-[#32444f] transition">
                            Talk to Sales
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Input bar */}
                  <div className="flex items-center gap-2 bg-[#202c33] p-2 border-t border-slate-800">
                    <div className="flex-1 rounded-lg bg-[#2a3942] px-3 py-2 text-xs text-slate-400">
                      Type a message
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <Send className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Section: Flow Builder (Build your workflow once) */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Visual Automation
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Build your workflow once. Let Workvero run it.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Create powerful automations with triggers, conditions, messages,
              tags, delays, and follow-ups — without writing code.
            </p>
          </div>

          {/* Flow Builder Mockup with Branching & Conditions */}
          <div className="mx-auto mt-14 max-w-5xl">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 sm:p-8 shadow-xl">
              <div
                className="relative rounded-xl border border-slate-200 bg-white p-6 sm:p-12 overflow-x-auto min-h-[500px]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, #e2e8f0 1.2px, transparent 1.2px)",
                  backgroundSize: "20px 20px",
                }}
              >
                <div className="flex flex-col items-center">
                  {/* Trigger Node */}
                  <div className="w-60 rounded-xl border-2 border-emerald-400 bg-white p-3.5 shadow-sm text-left">
                    <div className="flex items-center gap-2 text-emerald-600 mb-1">
                      <Zap className="h-4 w-4" />
                      <span className="text-xs font-bold uppercase">Trigger Node</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">New Message</p>
                    <p className="text-xs text-slate-500">Keyword / Intent Detected</p>
                  </div>

                  {/* Vertical Line */}
                  <div className="h-8 w-0.5 bg-slate-300"></div>

                  {/* Condition Node */}
                  <div className="w-64 rounded-xl border-2 border-amber-400 bg-white p-3.5 shadow-sm text-left">
                    <div className="flex items-center gap-2 text-amber-600 mb-1">
                      <GitBranch className="h-4 w-4" />
                      <span className="text-xs font-bold uppercase">Condition Node</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">Is this a qualified lead?</p>
                    <p className="text-xs text-slate-500">Contains email or requested quote</p>
                  </div>

                  {/* Branching Lines */}
                  <div className="relative w-full max-w-lg my-2">
                    <div className="h-6 border-b-2 border-slate-300 w-full"></div>
                    <div className="absolute left-1/4 -bottom-6 w-0.5 h-6 bg-slate-300"></div>
                    <div className="absolute right-1/4 -bottom-6 w-0.5 h-6 bg-slate-300"></div>
                  </div>

                  {/* Two Branch Columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-2xl mt-6">
                    {/* YES Branch */}
                    <div className="flex flex-col items-center space-y-4">
                      <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-800 border border-emerald-300">
                        YES (Lead)
                      </span>
                      <div className="w-60 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm text-left">
                        <div className="flex items-center gap-2 text-indigo-600 mb-1">
                          <Tag className="h-4 w-4" />
                          <span className="text-xs font-bold uppercase">Tag Node</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">Add Lead Tag</p>
                        <p className="text-xs text-slate-500">Tag contact as Qualified</p>
                      </div>

                      <div className="h-4 w-0.5 bg-slate-300"></div>

                      <div className="w-60 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm text-left">
                        <div className="flex items-center gap-2 text-blue-600 mb-1">
                          <MessageSquare className="h-4 w-4" />
                          <span className="text-xs font-bold uppercase">Message Node</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">Send WhatsApp Reply</p>
                        <p className="text-xs text-slate-500">Deliver booking link directly</p>
                      </div>

                      <div className="h-4 w-0.5 bg-slate-300"></div>

                      <div className="w-60 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm text-left">
                        <div className="flex items-center gap-2 text-purple-600 mb-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-xs font-bold uppercase">Delay Node</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">Wait 1 day → Follow Up</p>
                        <p className="text-xs text-slate-500">Check if booking confirmed</p>
                      </div>
                    </div>

                    {/* NO Branch */}
                    <div className="flex flex-col items-center space-y-4">
                      <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-bold text-slate-700 border border-slate-300">
                        NO (General)
                      </span>
                      <div className="w-60 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm text-left">
                        <div className="flex items-center gap-2 text-slate-600 mb-1">
                          <HelpCircle className="h-4 w-4" />
                          <span className="text-xs font-bold uppercase">Message Node</span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">Send FAQ Menu</p>
                        <p className="text-xs text-slate-500">Quick answers to common questions</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Flow Builder CTA Button */}
              <div className="mt-8 flex justify-center">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition"
                >
                  <span>Build your first workflow</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Section: Inbox + CRM */}
      <section className="py-20 lg:py-28 bg-slate-50/60 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Unified Inbox & CRM
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Every conversation. Every customer. One place.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Workvero combines conversations with customer context so your team
              can understand who they&apos;re talking to and what happens next.
            </p>
          </div>

          {/* Large 3-Column Product UI Mockup */}
          <div className="mx-auto mt-14 max-w-6xl">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[480px]">
                {/* COLUMN 1: Conversations list (3 cols) */}
                <div className="md:col-span-4 border-r border-slate-200 bg-slate-50/50 p-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Conversations (4)
                    </span>
                    <Filter className="h-3.5 w-3.5 text-slate-400" />
                  </div>

                  <div className="mt-3 space-y-2">
                    {/* Alex (Active) */}
                    <div className="rounded-xl border border-indigo-200 bg-white p-3 shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">Alex Morgan</span>
                        <span className="text-[10px] font-medium text-slate-400">2m</span>
                      </div>
                      <p className="text-xs text-slate-600 truncate mt-0.5">
                        Can you confirm our appointment time?
                      </p>
                      <div className="mt-2 flex items-center gap-1.5">
                        <PlatformIcon platform="whatsapp" size={14} />
                        <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                          WhatsApp
                        </span>
                      </div>
                    </div>

                    {/* Sarah */}
                    <div className="rounded-xl border border-transparent p-3 hover:bg-slate-100/70 transition">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-700">Sarah Jenkins</span>
                        <span className="text-[10px] text-slate-400">1h</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        Thanks, the demo video was very helpful!
                      </p>
                      <div className="mt-2 flex items-center gap-1.5">
                        <PlatformIcon platform="instagram" size={14} />
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                          Instagram
                        </span>
                      </div>
                    </div>

                    {/* Rahul */}
                    <div className="rounded-xl border border-transparent p-3 hover:bg-slate-100/70 transition">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-700">Rahul Patel</span>
                        <span className="text-[10px] text-slate-400">3h</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        Does your API support custom webhooks?
                      </p>
                      <div className="mt-2 flex items-center gap-1.5">
                        <PlatformIcon platform="telegram" size={14} />
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                          Telegram
                        </span>
                      </div>
                    </div>

                    {/* Maria */}
                    <div className="rounded-xl border border-transparent p-3 hover:bg-slate-100/70 transition">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-700">Maria Rossi</span>
                        <span className="text-[10px] text-slate-400">5h</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        Just placed an order, thank you!
                      </p>
                      <div className="mt-2 flex items-center gap-1.5">
                        <PlatformIcon platform="facebook" size={14} />
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                          Facebook
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* COLUMN 2: Conversation Thread (5 cols) */}
                <div className="md:col-span-5 flex flex-col justify-between border-r border-slate-200 bg-white">
                  {/* Thread Header */}
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 bg-white">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-xs text-indigo-600">
                        AM
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">Alex Morgan</h4>
                        <span className="text-[10px] text-slate-400">Active via WhatsApp</span>
                      </div>
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 border border-indigo-100">
                      Live Chat
                    </span>
                  </div>

                  {/* Messages Area */}
                  <div className="p-4 space-y-3 flex-1 overflow-y-auto">
                    <div className="flex justify-start">
                      <div className="max-w-[85%] rounded-2xl rounded-tl-xs bg-slate-100 p-3 text-xs text-slate-800">
                        Hi! I&apos;m interested in the service. How does your onboarding process work?
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-tr-xs bg-indigo-600 p-3 text-xs text-white">
                        <span className="text-[10px] opacity-80 block mb-0.5">Automated by Workvero</span>
                        Welcome Alex! We get you set up in minutes. I&apos;ve sent you our quick guide and demo link.
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="max-w-[85%] rounded-2xl rounded-tl-xs bg-slate-100 p-3 text-xs text-slate-800">
                        Can you confirm our appointment time?
                      </div>
                    </div>
                  </div>

                  {/* Quick Composer */}
                  <div className="border-t border-slate-100 p-3 bg-slate-50/50">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value="Sure Alex! Looking forward to talking tomorrow at 10 AM..."
                        className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none"
                      />
                      <button className="rounded-lg bg-indigo-600 p-2 text-white shadow-xs">
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* COLUMN 3: Contact Profile & Context (4 cols) */}
                <div className="md:col-span-3 bg-slate-50/40 p-4">
                  <div className="pb-3 border-b border-slate-200">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Contact Profile
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col items-center text-center">
                    <div className="h-14 w-14 rounded-full bg-slate-200 flex items-center justify-center text-slate-700 font-bold text-lg mb-2">
                      AM
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">Alex Morgan</h4>
                    <span className="mt-1 inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                      Lead
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="mt-5">
                    <span className="text-xs font-bold text-slate-600">Tags</span>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <span className="rounded bg-indigo-50 border border-indigo-200 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                        Interested
                      </span>
                      <span className="rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                        WhatsApp
                      </span>
                      <span className="rounded bg-purple-50 border border-purple-200 px-2 py-0.5 text-[11px] font-medium text-purple-700">
                        Demo Requested
                      </span>
                    </div>
                  </div>

                  {/* Interaction History */}
                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <span className="text-xs font-bold text-slate-600">Interaction History</span>
                    <div className="mt-2 space-y-2 text-[11px] text-slate-500">
                      <div className="flex items-center justify-between">
                        <span>First interaction</span>
                        <span className="font-medium text-slate-700">Yesterday</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Flow Triggered</span>
                        <span className="font-medium text-slate-700">Welcome Inbound</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Channel</span>
                        <span className="font-medium text-slate-700">+1 (555) 234-5678</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Supporting Capabilities Bullet Points */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
              <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                <span className="text-xs font-bold text-slate-800">Unified Inbox</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                <span className="text-xs font-bold text-slate-800">Contact Profiles</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                <span className="text-xs font-bold text-slate-800">Interaction History</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                <span className="text-xs font-bold text-slate-800">Custom Tags</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                <span className="text-xs font-bold text-slate-800">Manual Replies</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
                <span className="text-xs font-bold text-slate-800">Human Handoff</span>
              </div>
            </div>

            <p className="mt-8 text-center text-sm font-semibold text-slate-700">
              See the conversation. See the customer. Take action.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Section: AI Capabilities */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mb-4">
              <Bot className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Let AI handle the repetitive thinking.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Use your own AI provider to understand conversations, personalize
              responses, identify intent, and route customers through your workflows.
            </p>
          </div>

          {/* 4 Cards: Understand, Respond, Route, Personalize */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Understand</h3>
              <p className="mt-2 text-sm text-slate-600">
                Detect what the customer wants from unstructured messages and audio clips.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Respond</h3>
              <p className="mt-2 text-sm text-slate-600">
                Generate helpful, context-aware responses according to your custom instructions.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
                <GitBranch className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Route</h3>
              <p className="mt-2 text-sm text-slate-600">
                Send conversations down the right path based on sentiment and urgency.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 mb-4">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Personalize</h3>
              <p className="mt-2 text-sm text-slate-600">
                Use customer tags and prior purchase context to make every interaction relevant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Section: Use Cases */}
      <section className="py-20 lg:py-28 bg-slate-50/70 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Solutions & Teams
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Built for businesses that live in conversations.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* E-commerce */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-base font-bold text-slate-900">E-commerce</h3>
              <p className="mt-2 text-sm text-slate-600">
                Answer product questions, capture buyers, and follow up automatically.
              </p>
            </div>

            {/* Creators & Marketers */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-base font-bold text-slate-900">Creators & Marketers</h3>
              <p className="mt-2 text-sm text-slate-600">
                Turn comments and DMs into conversations and leads.
              </p>
            </div>

            {/* Service Businesses */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-base font-bold text-slate-900">Service Businesses</h3>
              <p className="mt-2 text-sm text-slate-600">
                Qualify inquiries and keep customers moving toward a booking or sale.
              </p>
            </div>

            {/* Growing Teams */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h3 className="text-base font-bold text-slate-900">Growing Teams</h3>
              <p className="mt-2 text-sm text-slate-600">
                Give your team one place to manage conversations and customer context.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Section: Features Grid */}
      <section id="features" className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Product Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to automate conversations.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Workflow,
                title: "Visual Flow Builder",
                desc: "Build automation workflows visually.",
              },
              {
                platform: "whatsapp",
                title: "WhatsApp Automation",
                desc: "Automate WhatsApp conversations through Meta.",
              },
              {
                icon: MessagesSquare,
                title: "Unified Inbox",
                desc: "Manage supported conversations from one interface.",
              },
              {
                icon: Users,
                title: "Contact CRM",
                desc: "Organize customer information and interaction history.",
              },
              {
                icon: Tag,
                title: "Tags",
                desc: "Organize contacts and trigger workflows with customer context.",
              },
              {
                icon: ListOrdered,
                title: "Sequences",
                desc: "Follow up with leads automatically.",
              },
              {
                icon: Bot,
                title: "AI Responses",
                desc: "Use AI to understand and respond to conversations.",
              },
              {
                icon: MessageCircle,
                title: "Comment-to-DM",
                desc: "Turn supported comments into conversations automatically.",
              },
              {
                icon: Radio,
                title: "Broadcasts",
                desc: "Send targeted messages to selected audiences.",
              },
              {
                icon: Zap,
                title: "Webhooks & API",
                desc: "Connect Workvero with external systems.",
              },
              {
                icon: Layers,
                title: "Multi-platform",
                desc: "Manage supported messaging channels from one workspace.",
              },
            ].map((f, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-indigo-200 transition"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-4">
                  {"platform" in f && f.platform ? (
                    <PlatformIcon platform={f.platform} size={20} />
                  ) : "icon" in f && f.icon ? (
                    <f.icon className="h-5 w-5" />
                  ) : null}
                </div>
                <h3 className="text-base font-bold text-slate-900">{f.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Section: Platforms */}
      <section id="platforms" className="py-20 lg:py-28 bg-slate-50/70 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Integrations
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Meet your customers where they already are.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              One workspace. Multiple channels. One customer history.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {[
              { name: "Instagram", platform: "instagram", desc: "DMs & Comments" },
              { name: "Facebook", platform: "facebook", desc: "Page Messages" },
              { name: "WhatsApp", platform: "whatsapp", desc: "Meta Cloud API" },
              { name: "Telegram", platform: "telegram", desc: "Bot & Channels" },
              { name: "X / Twitter", platform: "twitter", desc: "Direct Messages" },
              { name: "Bluesky", platform: "bluesky", desc: "Network Feeds" },
              { name: "Reddit", platform: "reddit", desc: "Community Chats" },
            ].map((p) => (
              <div
                key={p.platform}
                className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs transition hover:shadow-md hover:border-indigo-200"
              >
                <div className="mb-3">
                  <PlatformIcon platform={p.platform} size={32} />
                </div>
                <h4 className="text-xs font-bold text-slate-900">{p.name}</h4>
                <span className="text-[11px] text-slate-500 mt-1">{p.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Section: Why Workvero (Benefits) */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Business Outcomes
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Less busywork. More conversations that matter.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-8 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 mb-6">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Save Time</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Automate repetitive conversations and follow-ups so you can focus on building your core business.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-8 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 mb-6">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Respond Faster</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Give customers immediate responses when your team isn&apos;t available, keeping conversion rates high.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-8 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700 mb-6">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Never Lose Context</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Keep conversations, contacts, tags, and history together so any team member can step in seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Section: Managed SaaS Benefit */}
      <section className="py-20 lg:py-28 bg-slate-50/60 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Fully Managed Cloud
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything is handled for you.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
            Workvero gives you the power of automation without the overhead of running the infrastructure yourself.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto text-left">
            <div className="rounded-xl bg-white p-6 border border-slate-200 shadow-2xs">
              <h3 className="text-base font-bold text-slate-900 mb-1">Quick setup</h3>
              <p className="text-sm text-slate-600">Start using Workvero without deployment work.</p>
            </div>
            <div className="rounded-xl bg-white p-6 border border-slate-200 shadow-2xs">
              <h3 className="text-base font-bold text-slate-900 mb-1">Managed infrastructure</h3>
              <p className="text-sm text-slate-600">No server maintenance or infrastructure management.</p>
            </div>
            <div className="rounded-xl bg-white p-6 border border-slate-200 shadow-2xs">
              <h3 className="text-base font-bold text-slate-900 mb-1">Automatic updates</h3>
              <p className="text-sm text-slate-600">Get product improvements without manually upgrading anything.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 15. Section: Pricing (Revealed here after product value) */}
      <section id="pricing" className="py-20 lg:py-28 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Simple Pricing
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Powerful automation shouldn&apos;t be expensive.
            </h2>
            <p className="mt-4 text-slate-500 text-sm">
              Simple pricing. One plan.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-md">
            <div className="rounded-3xl border-2 border-indigo-600/20 bg-white p-8 sm:p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-indigo-600 text-white text-[11px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                Full Access
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Workvero</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold tracking-tight text-slate-900">$5</span>
                <span className="text-base font-medium text-slate-500">/ month</span>
              </div>
              <p className="mt-4 text-sm text-slate-600">
                Everything you need to automate your customer conversations.
              </p>

              <ul className="mt-8 space-y-3.5 text-sm text-slate-700">
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                  <span>Visual Flow Builder</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                  <span>WhatsApp automation</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                  <span>Unified Inbox</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                  <span>Contact CRM</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                  <span>Tags</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                  <span>Sequences</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                  <span>AI responses</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                  <span>Multi-platform messaging</span>
                </li>
              </ul>

              <Link
                href="/register"
                className="mt-8 block w-full rounded-xl bg-indigo-600 py-3.5 text-center text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:bg-indigo-700 active:scale-[0.99]"
              >
                Start Automating →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 16. Section: Final CTA */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-indigo-600 px-6 py-16 text-center sm:px-16 shadow-xl relative overflow-hidden">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to make work work for you?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg text-indigo-100">
              Automate conversations. Capture leads. Follow up. Keep your customers moving.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/register"
                className="w-full sm:w-auto rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-600 shadow-sm transition hover:bg-indigo-50"
              >
                Start Automating →
              </Link>
              <Link
                href="#product"
                className="w-full sm:w-auto rounded-xl border border-indigo-400 bg-indigo-700/60 px-8 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                See Workvero in action
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 17. Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
            {/* Brand column */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2.5">
                <Image
                  src="/logo.png"
                  alt="Workvero"
                  width={24}
                  height={24}
                  className="rounded"
                />
                <span className="text-base font-bold text-slate-900">Workvero</span>
              </Link>
              <p className="mt-3 text-sm text-slate-500">Make work work for you.</p>
            </div>

            {/* Product */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Product
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link href="#features" className="hover:text-indigo-600">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#platforms" className="hover:text-indigo-600">
                    Platforms
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-indigo-600">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link href="/dashboard" className="hover:text-indigo-600">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-indigo-600">
                    Help Center
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company & Legal */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Company & Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <Link href="/login" className="hover:text-indigo-600">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-indigo-600">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-indigo-600">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-indigo-600">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-100 pt-8 text-center sm:text-left">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} Workvero. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
