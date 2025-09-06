import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
    ChevronRight,
    Download,
    LogIn,
    Menu,
    MonitorSmartphone,
    Server,
    Trophy,
    Users,
    Globe2,
    Shield,
    Swords,
    Zap,
    BellRing,
    ExternalLink,
    Info,
} from "lucide-react";

/**
 * Landing page layout for a Metin2 private server using shadcn/ui components.
 *
 * This component contains sections commonly found on private server websites,
 * such as hero banners with call to action, live server status, feature grid,
 * news feed, rankings, download and registration forms, guides, FAQ, and footer.
 * Data arrays (NEWS, RANK_PLAYERS, etc.) should be replaced with live data from
 * your backend or CMS. Tailwind utility classes are used for styling.
 */

// Navigation links
const NAV = [
    { label: "Home", href: "#home" },
    { label: "News", href: "#news" },
    { label: "Download", href: "#download" },
    { label: "Rankings", href: "#rankings" },
    { label: "Guides", href: "#guides" },
    { label: "Shop", href: "#shop" },
];

// Available languages
const LANGS = [
    { code: "en", name: "English" },
    { code: "de", name: "Deutsch" },
    { code: "pl", name: "Polski" },
    { code: "ro", name: "Română" },
    { code: "tr", name: "Türkçe" },
];

// Feature items for the features section
const FEATURES = [
    {
        icon: <Shield className="h-5 w-5" />,
        title: "Anti-Cheat",
        text: "Active protection & manual moderation.",
    },
    {
        icon: <Swords className="h-5 w-5" />,
        title: "Balanced PVM/PVP",
        text: "Mid-rate progression with fair metas.",
    },
    {
        icon: <Zap className="h-5 w-5" />,
        title: "QoL Systems",
        text: "Autoloot, wiki, helper & smart drops.",
    },
    {
        icon: <BellRing className="h-5 w-5" />,
        title: "Weekly Events",
        text: "Metin Hunt, OX, Dungeon Rush & more.",
    },
];

// Sample news posts (replace with real news)
const NEWS = [
    {
        id: 1,
        title: "Patch 1.2 — Dungeon Rebalance",
        date: "2025-08-22",
        excerpt: "Adjusted cooldowns, reworked rewards, added new achievements.",
        link: "#",
    },
    {
        id: 2,
        title: "Summer Event — Duskbringer",
        date: "2025-07-30",
        excerpt: "Collect Twilight Tokens from Metin stones for cosmetics.",
        link: "#",
    },
    {
        id: 3,
        title: "Server Maintenance Report",
        date: "2025-07-15",
        excerpt: "Improved channel stability and login queue system.",
        link: "#",
    },
];

// Sample player rankings (replace with live ranking data)
const RANK_PLAYERS = [
    { pos: 1, name: "Nyssa", level: 120, guild: "Elders", className: "Ninja" },
    { pos: 2, name: "Hypnos", level: 119, guild: "Dawn", className: "Shaman" },
    { pos: 3, name: "Ambrose", level: 118, guild: "Scholars", className: "Warrior" },
    { pos: 4, name: "Arthur", level: 117, guild: "Tesla", className: "Sura" },
];

// Sample guild rankings (replace with live ranking data)
const RANK_GUILDS = [
    { pos: 1, name: "Elders", members: 48, power: 9812 },
    { pos: 2, name: "Dawn", members: 51, power: 9543 },
    { pos: 3, name: "Scholars", members: 42, power: 9101 },
    { pos: 4, name: "Tesla", members: 37, power: 8740 },
];

// Steps for the getting started section
const HOWTO = [
    {
        step: 1,
        title: "Create account",
        text: "Register with email/username.",
        icon: <Users className="h-5 w-5" />,
    },
    {
        step: 2,
        title: "Download client",
        text: "Grab the launcher & verify files.",
        icon: <Download className="h-5 w-5" />,
    },
    {
        step: 3,
        title: "Start playing",
        text: "Log in, pick a kingdom & begin.",
        icon: <MonitorSmartphone className="h-5 w-5" />,
    },
];

export default function Metin2Landing() {
    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-neutral-900 to-black text-zinc-100">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/40 border-b border-white/5">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex h-14 items-center justify-between">
                        {/* Left side: mobile menu + logo */}
                        <div className="flex items-center gap-2">
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button variant="ghost" size="icon" className="md:hidden">
                                        <Menu className="h-5 w-5" />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="left" className="w-80">
                                    <SheetHeader>
                                        <SheetTitle>Menu</SheetTitle>
                                    </SheetHeader>
                                    <nav className="mt-4 grid gap-2">
                                        {NAV.map((n) => (
                                            <Button key={n.label} variant="ghost" className="justify-start" asChild>
                                                <a href={n.href}>{n.label}</a>
                                            </Button>
                                        ))}
                                    </nav>
                                    <Separator className="my-4" />
                                    <div className="flex items-center gap-2">
                                        <Select defaultValue={LANGS[0].code}>
                                            <SelectTrigger className="w-40">
                                                <Globe2 className="mr-2 h-4 w-4" />
                                                <SelectValue placeholder="Language" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {LANGS.map((l) => (
                                                    <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </SheetContent>
                            </Sheet>
                            {/* Logo and name */}
                            <a href="#home" className="inline-flex items-center gap-2 font-semibold">
                                <img src="https://placehold.co/32x32" alt="Logo" className="h-8 w-8 rounded" />
                                <span className="tracking-wide">ECLIPSE MT2</span>
                                <Badge className="ml-1" variant="secondary">BETA</Badge>
                            </a>
                        </div>
                        {/* Navigation (desktop) */}
                        <NavigationMenu className="hidden md:flex">
                            <NavigationMenuList>
                                {NAV.map((n) => (
                                    <NavigationMenuItem key={n.label}>
                                        <a className="px-3 py-2 text-sm hover:text-white/90" href={n.href}>{n.label}</a>
                                    </NavigationMenuItem>
                                ))}
                            </NavigationMenuList>
                        </NavigationMenu>
                        {/* Language selector & auth actions */}
                        <div className="hidden items-center gap-2 md:flex">
                            <Select defaultValue="en">
                                <SelectTrigger className="w-36">
                                    <Globe2 className="mr-2 h-4 w-4" />
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {LANGS.map((l) => (
                                        <SelectItem key={l.code} value={l.code}>{l.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button variant="ghost" className="gap-2" asChild>
                                <a href="#login"><LogIn className="h-4 w-4" /> Login</a>
                            </Button>
                            <Button className="gap-2" asChild>
                                <a href="#register"><Users className="h-4 w-4" /> Register</a>
                            </Button>
                        </div>
                    </div>
                </div>
            </header>
            {/* Hero section */}
            <section id="home" className="relative overflow-hidden">
                <div
                    className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1584395630827-860eee694d7b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"
                    aria-hidden
                />
                <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
                    <div className="max-w-2xl">
                        <Badge variant="outline" className="mb-4 border-white/20 bg-black/30">International • Middleschool</Badge>
                        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
                            Conquer the Kingdoms of <span className="text-white/90">Eclipse</span>
                        </h1>
                        <p className="mt-4 text-white/80 md:text-lg">
                            Balanced PVM/PVP, weekly events and a fair mid-rate progression. Hunt Metin stones, clear dungeons and
                            climb the rankings.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Button size="lg" className="gap-2" asChild>
                                <a href="#download"><Download className="h-5 w-5" /> Download</a>
                            </Button>
                            <Button size="lg" variant="secondary" className="gap-2" asChild>
                                <a href="#register"><Users className="h-5 w-5" /> Create account</a>
                            </Button>
                            <Button variant="outline" className="gap-2" asChild>
                                <a href="#discord"><ExternalLink className="h-4 w-4" /> Discord</a>
                            </Button>
                        </div>
                        {/* Live status and rates grid */}
                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            <Card className="bg-black/40">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <Server className="h-4 w-4" /> Live Status
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center justify-between text-sm">
                                        <span>Players Online</span>
                                        <span className="font-semibold">1,284</span>
                                    </div>
                                    <Progress value={72} aria-label="Population" />
                                    <div className="grid grid-cols-3 gap-2 text-xs text-white/80">
                                        <div className="rounded border border-white/10 p-2">Ch1: Stable</div>
                                        <div className="rounded border border-white/10 p-2">Ch2: Stable</div>
                                        <div className="rounded border border-white/10 p-2">Ch3: Busy</div>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="bg-black/40">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-base flex items-center gap-2">
                                        <Info className="h-4 w-4" /> Rates & Type
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="grid grid-cols-2 gap-3 text-sm">
                                    <div className="rounded border border-white/10 p-3">
                                        <span className="text-white/70">EXP</span>
                                        <div className="font-semibold">x5</div>
                                    </div>
                                    <div className="rounded border border-white/10 p-3">
                                        <span className="text-white/70">Yang</span>
                                        <div className="font-semibold">x3</div>
                                    </div>
                                    <div className="rounded border border-white/10 p-3">
                                        <span className="text-white/70">Drop</span>
                                        <div className="font-semibold">x2</div>
                                    </div>
                                    <div className="rounded border border-white/10 p-3">
                                        <span className="text-white/70">Max Lv</span>
                                        <div className="font-semibold">120</div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
            {/* Features */}
            <section id="features" className="mx-auto max-w-7xl px-4 py-12">
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Why play on Eclipse?</h2>
                <p className="mt-2 text-white/70">Systems that respect your time and reward your skill.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {FEATURES.map((f) => (
                        <Card key={f.title} className="bg-black/40">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-base flex items-center gap-2">
                                    {f.icon}
                                    {f.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-white/80">{f.text}</CardContent>
                        </Card>
                    ))}
                </div>
            </section>
            {/* News and Rankings */}
            <section id="news" className="mx-auto max-w-7xl px-4 py-12">
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* News feed */}
                    <Card className="lg:col-span-2 bg-black/40">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BellRing className="h-5 w-5" /> Latest News
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-5">
                            {NEWS.map((n) => (
                                <div key={n.id} className="rounded border border-white/10 p-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="font-semibold">{n.title}</h3>
                                        <span className="text-xs text-white/60">
                      {new Date(n.date).toLocaleDateString()}
                    </span>
                                    </div>
                                    <p className="mt-2 text-sm text-white/80">{n.excerpt}</p>
                                    <Button variant="link" className="mt-1 px-0" asChild>
                                        <a href={n.link}>
                                            Read more <ChevronRight className="ml-1 h-4 w-4" />
                                        </a>
                                    </Button>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    {/* Rankings with tabs */}
                    <Card className="bg-black/40">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Trophy className="h-5 w-5" /> Rankings
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Tabs defaultValue="players">
                                <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="players">Players</TabsTrigger>
                                    <TabsTrigger value="guilds">Guilds</TabsTrigger>
                                </TabsList>
                                <TabsContent value="players">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>#</TableHead>
                                                <TableHead>Name</TableHead>
                                                <TableHead>Lv</TableHead>
                                                <TableHead>Guild</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {RANK_PLAYERS.map((p) => (
                                                <TableRow key={p.pos}>
                                                    <TableCell>{p.pos}</TableCell>
                                                    <TableCell className="flex items-center gap-2">
                                                        <Avatar className="h-6 w-6">
                                                            <AvatarImage src={`https://avatar.vercel.sh/${p.name}`} />
                                                            <AvatarFallback>{p.name[0]}</AvatarFallback>
                                                        </Avatar>
                                                        {p.name}
                                                    </TableCell>
                                                    <TableCell>{p.level}</TableCell>
                                                    <TableCell>{p.guild}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TabsContent>
                                <TabsContent value="guilds">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>#</TableHead>
                                                <TableHead>Guild</TableHead>
                                                <TableHead>Members</TableHead>
                                                <TableHead>Power</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {RANK_GUILDS.map((g) => (
                                                <TableRow key={g.name}>
                                                    <TableCell>{g.pos}</TableCell>
                                                    <TableCell>{g.name}</TableCell>
                                                    <TableCell>{g.members}</TableCell>
                                                    <TableCell>{g.power}</TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TabsContent>
                            </Tabs>
                            <Button variant="link" className="mt-2 px-0" asChild>
                                <a href="#rankings">View full ladder</a>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </section>
            {/* Download and registration section */}
            <section id="download" className="mx-auto max-w-7xl px-4 py-12">
                <Card className="bg-gradient-to-br from-white/5 to-white/10 border-white/10">
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                            <span>Play Now</span>
                            <Badge variant="secondary">Windows • Launcher v0.9.3</Badge>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-6 md:grid-cols-2">
                        {/* Download column */}
                        <div>
                            <div className="grid gap-3">
                                <Button className="gap-2" size="lg" asChild>
                                    <a href="#launcher"><Download className="h-5 w-5" /> Download Launcher</a>
                                </Button>
                                <div className="flex items-center gap-2 text-sm text-white/70">
                                    <span>MD5:</span>
                                    <code className="rounded bg-black/40 px-2 py-1">d41d8cd98f00b204e9800998ecf8427e</code>
                                </div>
                                <Alert className="mt-2">
                                    <AlertTitle>Having issues?</AlertTitle>
                                    <AlertDescription>
                                        Add the game folder to your antivirus exclusions and run the launcher as Administrator.
                                    </AlertDescription>
                                </Alert>
                            </div>
                        </div>
                        {/* Registration form column */}
                        <div>
                            <form className="grid gap-3 rounded border border-white/10 p-4">
                                <div className="grid gap-2">
                                    <label className="text-sm text-white/80">Username</label>
                                    <Input placeholder="Your nickname" />
                                </div>
                                <div className="grid gap-2">
                                    <label className="text-sm text-white/80">Email</label>
                                    <Input type="email" placeholder="you@example.com" />
                                </div>
                                <div className="grid gap-2">
                                    <label className="text-sm text-white/80">Password</label>
                                    <Input type="password" placeholder="••••••••" />
                                </div>
                                <Button type="button" className="mt-1">Create account</Button>
                                <p className="text-xs text-white/60">
                                    By creating an account you agree to our{' '}
                                    <a className="underline" href="#tos">
                                        Terms of Service
                                    </a>
                                    .
                                </p>
                            </form>
                        </div>
                    </CardContent>
                </Card>
            </section>
            {/* Guides */}
            <section id="guides" className="mx-auto max-w-7xl px-4 py-12">
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Getting Started</h2>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                    {HOWTO.map((it) => (
                        <Card key={it.step} className="bg-black/40">
                            <CardHeader className="pb-2">
                                <CardTitle className="flex items-center gap-2">
                                    {it.icon} Step {it.step}: {it.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-white/80">{it.text}</CardContent>
                        </Card>
                    ))}
                </div>
                {/* FAQ accordion */}
                <Accordion type="single" collapsible className="mt-6">
                    <AccordionItem value="faq1">
                        <AccordionTrigger>How do I migrate from another server?</AccordionTrigger>
                        <AccordionContent>
                            We currently do not offer character transfers. However, we run frequent boost events for new players.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="faq2">
                        <AccordionTrigger>Are bots allowed?</AccordionTrigger>
                        <AccordionContent>
                            No. Our anti-cheat and active moderation team enforce a strict no-bot policy.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>
            {/* Footer */}
            <footer className="border-t border-white/10 bg-black/40">
                <div className="mx-auto max-w-7xl px-4 py-10">
                    <div className="grid gap-6 md:grid-cols-4">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <img src="https://placehold.co/28x28" alt="Logo" className="h-7 w-7 rounded" />
                                <span className="font-semibold tracking-wide">ECLIPSE MT2</span>
                            </div>
                            <p className="text-sm text-white/70">
                                A modern Metin2 private server focused on fair progression and community events.
                            </p>
                        </div>
                        <div>
                            <h4 className="mb-2 font-semibold">Game</h4>
                            <ul className="space-y-1 text-sm text-white/80">
                                <li>
                                    <a href="#news" className="hover:underline">
                                        News
                                    </a>
                                </li>
                                <li>
                                    <a href="#rankings" className="hover:underline">
                                        Rankings
                                    </a>
                                </li>
                                <li>
                                    <a href="#guides" className="hover:underline">
                                        Guides
                                    </a>
                                </li>
                                <li>
                                    <a href="#shop" className="hover:underline">
                                        Item Shop
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-2 font-semibold">Support</h4>
                            <ul className="space-y-1 text-sm text-white/80">
                                <li>
                                    <a href="#faq" className="hover:underline">
                                        FAQ
                                    </a>
                                </li>
                                <li>
                                    <a href="#tickets" className="hover:underline">
                                        Open Ticket
                                    </a>
                                </li>
                                <li>
                                    <a href="#rules" className="hover:underline">
                                        Rules
                                    </a>
                                </li>
                                <li>
                                    <a href="#privacy" className="hover:underline">
                                        Privacy
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-2 font-semibold">Community</h4>
                            <div className="flex flex-wrap gap-2">
                                <Badge variant="secondary">Discord</Badge>
                                <Badge variant="secondary">Instagram</Badge>
                                <Badge variant="secondary">YouTube</Badge>
                            </div>
                            <p className="mt-3 text-xs text-white/60">
                                © {new Date().getFullYear()} Eclipse MT2. Not affiliated with Gameforge.
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
