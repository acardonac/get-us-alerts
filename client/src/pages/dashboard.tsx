import { useState, useMemo, useEffect } from "react";
import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { SourceStatus, NormalizedItem } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import {
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Clock,
  ExternalLink,
  Search,
  Filter,
  Shield,
  Radio,
  ArrowDown,
  Menu,
  ClipboardList,
  Share2,
  Copy,
  Check,
  HelpCircle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SiX, SiFacebook, SiLinkedin } from "react-icons/si";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatDistanceToNow, format } from "date-fns";
import { MapFilter } from "@/components/MapFilter";
import { regions } from "@shared/regions";
import { 
  GiAirplaneDeparture, 
  GiIsland,
  GiEagleEmblem
} from "react-icons/gi";
import { 
  MdTravelExplore, 
  MdOutlineWarningAmber,
  MdOutlineNotificationsActive,
  MdOutlineConstruction
} from "react-icons/md";
import { 
  FaGlobeAmericas 
} from "react-icons/fa";
import { 
  WiHurricane 
} from "react-icons/wi";
import logoImage from "@assets/getusalerts-logo_1767495575571.png";
import heroBackground from "@assets/stock_images/american_flag_patrio_298c3d09.jpg";
import { AIChatDrawer } from "@/components/AIChatDrawer";
import { useChatContext } from "@/contexts/ChatContext";

const alertCategories = [
  {
    id: "airspace",
    title: "Airspace Restrictions",
    description: "FAA Temporary Flight Restrictions (TFRs) affecting US airspace",
    icon: GiAirplaneDeparture,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-500/10",
    filterQuery: "TFR",
  },
  {
    id: "weather",
    title: "Weather Alerts",
    description: "National Weather Service alerts for hurricanes, storms, and severe weather conditions",
    icon: WiHurricane,
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-500/10",
    filterQuery: "weather",
  },
  {
    id: "travel",
    title: "US Travel Advisories",
    description: "State Department travel warnings and safety alerts for international destinations",
    icon: MdTravelExplore,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-500/10",
    filterQuery: "State Department",
  },
  {
    id: "foreign",
    title: "Foreign Advisories",
    description: "International government advisories about travel to the US",
    icon: FaGlobeAmericas,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-500/10",
    filterQuery: "foreign advisory",
  },
  {
    id: "regional",
    title: "Regional Alerts",
    description: "Specific alerts for Puerto Rico, USVI, and Caribbean territories",
    icon: GiIsland,
    color: "text-teal-600 dark:text-teal-400",
    bgColor: "bg-teal-500/10",
    filterQuery: "Puerto Rico",
  },
  {
    id: "public-safety",
    title: "Public Safety Alerts",
    description: "General public safety alerts and emergency notifications not primarily weather or travel related",
    icon: MdOutlineNotificationsActive,
    color: "text-rose-600 dark:text-rose-400",
    bgColor: "bg-rose-500/10",
    filterQuery: "public safety",
  },
  {
    id: "critical",
    title: "Critical Warnings",
    description: "Urgent alerts requiring immediate attention when sources indicate high urgency",
    icon: MdOutlineWarningAmber,
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-500/10",
    filterQuery: "warning",
  },
  {
    id: "infrastructure",
    title: "Infrastructure Disruptions",
    description: "Disruptions affecting services such as power outages, transportation shutdowns, or water advisories",
    icon: MdOutlineConstruction,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-500/10",
    filterQuery: "outage",
  },
];

function HeroSection() {
  const scrollToMap = () => {
    document.getElementById("map-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden border-b">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/50" />
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24 relative">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="outline" className="text-xs text-white/90 border-white/30 bg-white/10">Real-time Monitoring</Badge>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 text-white" data-testid="text-hero-title">
            Stay Informed with Official Alerts & Preparedness Advice
          </h1>
          <p className="text-lg text-white/80 mb-6 leading-relaxed">
            Get reliable public safety alerts and practical preparedness tips for your area. See real-time updates from trusted official sources, all in one place.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <Button onClick={scrollToMap} data-testid="button-hero-regional">
              <Radio className="w-4 h-4 mr-2" />
              View Regional Alerts
            </Button>
            <Link href="/preparedness-tools">
              <Button variant="outline" className="bg-white/10 border-white/30 text-white" data-testid="button-hero-preparedness">
                <ClipboardList className="w-4 h-4 mr-2" />
                Preparedness Tools
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AlertCategoryCard({ 
  category,
  onClick,
  isActive,
}: { 
  category: typeof alertCategories[0];
  onClick: () => void;
  isActive: boolean;
}) {
  const Icon = category.icon;
  
  return (
    <Card 
      className={`h-full cursor-pointer transition-all hover-elevate ${isActive ? "ring-2 ring-primary" : ""}`}
      onClick={onClick}
      data-testid={`card-category-${category.id}`}
    >
      <CardContent className="p-6">
        <div className="flex flex-col gap-4">
          <div className={`w-12 h-12 rounded-md ${category.bgColor} flex items-center justify-center`}>
            <Icon className={`w-6 h-6 ${category.color}`} />
          </div>
          <div>
            <h3 className="font-medium mb-1">{category.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {category.description}
            </p>
          </div>
          {isActive && (
            <Badge variant="secondary" className="w-fit text-xs">
              Active Filter
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function AlertCategoriesSection({
  onCategoryClick,
  activeCategory,
}: {
  onCategoryClick: (filterQuery: string, categoryId: string) => void;
  activeCategory: string;
}) {
  return (
    <section className="py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold mb-2">Types of Alerts We Monitor</h2>
          <p className="text-muted-foreground">
            Click a category to filter alerts. Comprehensive coverage from trusted official sources.
          </p>
        </div>
        <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {alertCategories.map((category) => (
            <AlertCategoryCard 
              key={category.id} 
              category={category}
              onClick={() => onCategoryClick(category.filterQuery, category.id)}
              isActive={activeCategory === category.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SourceCard({
  source,
  onRefresh,
  isRefreshing,
}: {
  source: SourceStatus;
  onRefresh: (sourceId: string) => void;
  isRefreshing: boolean;
}) {
  const typeColors: Record<string, string> = {
    json: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
    rss: "bg-orange-500/10 text-orange-700 dark:text-orange-400",
    "html-watch": "bg-purple-500/10 text-purple-700 dark:text-purple-400",
  };

  const formatTime = (dateStr: string | null) => {
    if (!dateStr) return "Never";
    try {
      return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
    } catch {
      return "Unknown";
    }
  };

  const truncateUrl = (url: string, maxLen = 40) => {
    if (url.length <= maxLen) return url;
    return url.substring(0, maxLen) + "...";
  };

  return (
    <Card className="h-full flex flex-col" data-testid={`card-source-${source.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <CardTitle className="text-base font-medium leading-tight">
            {source.label}
          </CardTitle>
          <Badge
            variant="secondary"
            className={`text-xs font-medium shrink-0 ${typeColors[source.type] || ""}`}
          >
            {source.type}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <div className="space-y-2 flex-1">
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
            title={source.url}
            data-testid={`link-source-url-${source.id}`}
          >
            <span className="truncate">{truncateUrl(source.url)}</span>
            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
          </a>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span>Last fetched: {formatTime(source.lastFetchedAt)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            {source.ok ? (
              <Badge
                variant="secondary"
                className="bg-green-500/10 text-green-700 dark:text-green-400 text-xs"
                data-testid={`badge-status-ok-${source.id}`}
              >
                <CheckCircle className="w-3 h-3 mr-1" />
                OK
              </Badge>
            ) : (
              <Badge
                variant="secondary"
                className="bg-red-500/10 text-red-700 dark:text-red-400 text-xs"
                data-testid={`badge-status-error-${source.id}`}
                title={source.error || "Error"}
              >
                <AlertTriangle className="w-3 h-3 mr-1" />
                Error
              </Badge>
            )}
            {source.changeCount > 0 && (
              <Badge
                variant="secondary"
                className="bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs"
                data-testid={`badge-changes-${source.id}`}
              >
                {source.changeCount} change{source.changeCount !== 1 ? "s" : ""}
              </Badge>
            )}
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onRefresh(source.id)}
            disabled={isRefreshing}
            data-testid={`button-refresh-${source.id}`}
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isRefreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ItemCard({ item }: { item: NormalizedItem }) {
  const [copied, setCopied] = useState(false);
  const { explainAlert } = useChatContext();
  
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return null;
    try {
      const date = new Date(dateStr);
      return format(date, "MMM d, yyyy 'at' h:mm a");
    } catch {
      return null;
    }
  };

  const escapeHtml = (str: string) => {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  };

  const shareUrl = item.link || window.location.href;
  const shareText = `${item.title} - via Get US Alerts`;

  const handleShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedText = encodeURIComponent(shareText);
    
    let url = "";
    switch (platform) {
      case "twitter":
        url = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
        break;
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case "linkedin":
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      case "copy":
        navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        return;
    }
    
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer,width=600,height=400");
    }
  };

  return (
    <Card className="hover-elevate" data-testid={`card-item-${item.id}`}>
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div className="flex-1 min-w-0">
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-medium hover:text-primary transition-colors flex items-center gap-1.5 group"
                  data-testid={`link-item-${item.id}`}
                >
                  <span dangerouslySetInnerHTML={{ __html: escapeHtml(item.title) }} />
                  <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </a>
              ) : (
                <h3 className="text-base font-medium" dangerouslySetInnerHTML={{ __html: escapeHtml(item.title) }} />
              )}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0" data-testid={`button-share-${item.id}`}>
                  <Share2 className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleShare("twitter")} data-testid="share-twitter">
                  <SiX className="w-4 h-4 mr-2" />
                  Share on X
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleShare("facebook")} data-testid="share-facebook">
                  <SiFacebook className="w-4 h-4 mr-2" />
                  Share on Facebook
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleShare("linkedin")} data-testid="share-linkedin">
                  <SiLinkedin className="w-4 h-4 mr-2" />
                  Share on LinkedIn
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleShare("copy")} data-testid="share-copy">
                  {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                  {copied ? "Copied!" : "Copy Link"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => explainAlert(item)} data-testid={`explain-alert-${item.id}`}>
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Explain this alert
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
            <span className="font-medium">{item.sourceLabel}</span>
            {formatDate(item.publishedAt) && (
              <>
                <span className="text-border">|</span>
                <span>{formatDate(item.publishedAt)}</span>
              </>
            )}
          </div>

          {item.summary && (
            <p
              className="text-sm text-muted-foreground leading-relaxed line-clamp-3"
              dangerouslySetInnerHTML={{ __html: escapeHtml(item.summary) }}
            />
          )}

          <div className="flex items-center justify-between gap-2 flex-wrap">
            {item.tags.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap">
                {item.tags.slice(0, 5).map((tag, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="text-xs bg-muted/50"
                  >
                    {tag}
                  </Badge>
                ))}
                {item.tags.length > 5 && (
                  <span className="text-xs text-muted-foreground">
                    +{item.tags.length - 5} more
                  </span>
                )}
              </div>
            )}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => explainAlert(item)}
                  className="ml-auto text-muted-foreground hover:text-foreground"
                  data-testid={`button-ask-ai-${item.id}`}
                >
                  <HelpCircle className="w-4 h-4 mr-1" />
                  Ask AI
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Get an AI explanation of this alert</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SourceCardSkeleton() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-5 w-16" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex gap-2">
            <Skeleton className="h-6 w-14" />
          </div>
          <Skeleton className="h-8 w-20" />
        </div>
      </CardContent>
    </Card>
  );
}

function ItemCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <div className="flex gap-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="h-16 w-full" />
        <div className="flex gap-1.5">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-14" />
        </div>
      </CardContent>
    </Card>
  );
}

const DISPLAY_LIMITS = [5, 10, 20, 50, 0] as const;
const DATE_RANGES = [
  { value: "all", label: "All time" },
  { value: "24h", label: "Last 24 hours" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
] as const;

const FILTERS_STORAGE_KEY = "us-alerts-saved-filters";
const REMEMBER_FILTERS_KEY = "us-alerts-remember-filters";

interface SavedFilters {
  sourceId: string;
  q: string;
  region: string | null;
  category: string;
  dateRange: string;
  displayLimit: number;
}

function loadSavedFilters(): SavedFilters | null {
  try {
    const rememberEnabled = localStorage.getItem(REMEMBER_FILTERS_KEY);
    if (rememberEnabled !== "true") return null;
    const saved = localStorage.getItem(FILTERS_STORAGE_KEY);
    if (!saved) return null;
    return JSON.parse(saved);
  } catch {
    return null;
  }
}

function saveFiltersToStorage(filters: SavedFilters): void {
  try {
    localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(filters));
  } catch {
    // localStorage not available
  }
}

export default function Dashboard() {
  const initialFilters = useMemo(() => loadSavedFilters(), []);
  
  const [selectedSource, setSelectedSource] = useState<string>(initialFilters?.sourceId || "all");
  const [searchQuery, setSearchQuery] = useState<string>(initialFilters?.q || "");
  const [selectedRegion, setSelectedRegion] = useState<string | null>(initialFilters?.region || null);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialFilters?.category || "all");
  const [selectedDateRange, setSelectedDateRange] = useState<string>(initialFilters?.dateRange || "all");
  const [displayLimit, setDisplayLimit] = useState<number>(initialFilters?.displayLimit || 5);
  const [rememberFilters, setRememberFilters] = useState<boolean>(() => {
    try {
      return localStorage.getItem(REMEMBER_FILTERS_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [appliedFilters, setAppliedFilters] = useState<{
    sourceId: string;
    q: string;
    region: string | null;
    category: string;
    dateRange: string;
  }>({ 
    sourceId: initialFilters?.sourceId || "all", 
    q: initialFilters?.q || "", 
    region: initialFilters?.region || null, 
    category: initialFilters?.category || "all", 
    dateRange: initialFilters?.dateRange || "all" 
  });

  useEffect(() => {
    if (rememberFilters) {
      saveFiltersToStorage({
        sourceId: appliedFilters.sourceId,
        q: appliedFilters.q,
        region: appliedFilters.region,
        category: appliedFilters.category,
        dateRange: appliedFilters.dateRange,
        displayLimit,
      });
    }
  }, [appliedFilters, displayLimit, rememberFilters]);

  const handleToggleRememberFilters = (enabled: boolean) => {
    setRememberFilters(enabled);
    try {
      if (enabled) {
        localStorage.setItem(REMEMBER_FILTERS_KEY, "true");
        saveFiltersToStorage({
          sourceId: appliedFilters.sourceId,
          q: appliedFilters.q,
          region: appliedFilters.region,
          category: appliedFilters.category,
          dateRange: appliedFilters.dateRange,
          displayLimit,
        });
      } else {
        localStorage.removeItem(REMEMBER_FILTERS_KEY);
        localStorage.removeItem(FILTERS_STORAGE_KEY);
        setSelectedSource("all");
        setSearchQuery("");
        setSelectedRegion(null);
        setSelectedCategory("all");
        setSelectedDateRange("all");
        setDisplayLimit(5);
        setAppliedFilters({ sourceId: "all", q: "", region: null, category: "all", dateRange: "all" });
      }
    } catch {
      // localStorage not available
    }
  };

  const hasActiveFilters = appliedFilters.sourceId !== "all" || 
    appliedFilters.q !== "" || 
    appliedFilters.region !== null || 
    appliedFilters.category !== "all" ||
    appliedFilters.dateRange !== "all";

  const filterByDate = (items: NormalizedItem[]): NormalizedItem[] => {
    if (appliedFilters.dateRange === "all") return items;
    
    const now = new Date();
    let cutoffDate: Date;
    
    switch (appliedFilters.dateRange) {
      case "24h":
        cutoffDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        break;
      case "7d":
        cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "30d":
        cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case "90d":
        cutoffDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      default:
        return items;
    }
    
    return items.filter((item) => {
      if (!item.publishedAt) return true;
      const itemDate = new Date(item.publishedAt);
      return itemDate >= cutoffDate;
    });
  };

  const sourcesQuery = useQuery<SourceStatus[]>({
    queryKey: ["/api/sources"],
    refetchInterval: 30000,
  });

  const itemsQuery = useQuery<NormalizedItem[]>({
    queryKey: [
      "/api/items",
      appliedFilters.sourceId,
      appliedFilters.q,
      appliedFilters.region,
    ],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (appliedFilters.sourceId && appliedFilters.sourceId !== "all") {
        params.set("sourceId", appliedFilters.sourceId);
      }
      if (appliedFilters.q) {
        params.set("q", appliedFilters.q);
      }
      if (appliedFilters.region) {
        params.set("region", appliedFilters.region);
      }
      const url = `/api/items${params.toString() ? `?${params.toString()}` : ""}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch items");
      return res.json();
    },
    refetchInterval: 30000,
  });

  const allItemsQuery = useQuery<NormalizedItem[]>({
    queryKey: ["/api/items", "all-for-counts"],
    queryFn: async () => {
      const res = await fetch("/api/items");
      if (!res.ok) throw new Error("Failed to fetch items");
      return res.json();
    },
    refetchInterval: 60000,
  });

  const filteredItems = useMemo(() => {
    return filterByDate(itemsQuery.data || []);
  }, [itemsQuery.data, appliedFilters.dateRange]);

  const categoryColors: Record<string, string> = {
    airspace: "#3b82f6",
    weather: "#f59e0b", 
    travel: "#22c55e",
    foreign: "#a855f7",
    regional: "#14b8a6",
    "public-safety": "#e11d48",
    critical: "#ef4444",
    infrastructure: "#ea580c",
  };

  const getCategoryForItem = (searchText: string): string | null => {
    const text = searchText.toLowerCase();
    
    if (text.includes("tfr") || text.includes("flight restriction") || text.includes("notam")) {
      return "airspace";
    }
    if (text.includes("weather") || text.includes("storm") || text.includes("hurricane") || 
        text.includes("tornado") || text.includes("flood") || text.includes("blizzard") ||
        text.includes("heat") || text.includes("freeze") || text.includes("wind")) {
      return "weather";
    }
    if (text.includes("state department") || text.includes("travel advisory")) {
      return "travel";
    }
    if (text.includes("fcdo") || text.includes("foreign") || text.includes("canada") && text.includes("advice")) {
      return "foreign";
    }
    if (text.includes("puerto rico") || text.includes("virgin islands") || text.includes("usvi")) {
      return "regional";
    }
    if (text.includes("evacuate") || text.includes("imminent") || text.includes("immediate") || 
        text.includes("shelter-in-place") || text.includes("shelter in place") || 
        text.includes("evacuation") || text.includes("take cover")) {
      return "critical";
    }
    if (text.includes("outage") || text.includes("power") || text.includes("water") || 
        text.includes("boil") || text.includes("airport closed") || text.includes("shutdown") || 
        text.includes("service disruption") || text.includes("closure")) {
      return "infrastructure";
    }
    if (text.includes("emergency") || text.includes("alert") || text.includes("notification") ||
        text.includes("civil") || text.includes("public safety")) {
      return "public-safety";
    }
    return null;
  };

  const matchesRegionToken = (searchText: string, token: string): boolean => {
    const lowerToken = token.toLowerCase();
    if (lowerToken.length <= 2) {
      const wordBoundaryRegex = new RegExp(`\\b${lowerToken}\\b`, 'i');
      return wordBoundaryRegex.test(searchText);
    }
    return searchText.includes(lowerToken);
  };

  const alertCounts = allItemsQuery.data
    ? regions.reduce((acc, region) => {
        const count = allItemsQuery.data!.filter((item) => {
          const searchText = `${item.title} ${item.summary || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
          return region.filterTokens.some((token) => matchesRegionToken(searchText, token));
        }).length;
        if (count > 0) {
          acc[region.id] = count;
        }
        return acc;
      }, {} as Record<string, number>)
    : {};

  const alertCategoriesByRegion = allItemsQuery.data
    ? regions.reduce((acc, region) => {
        const regionItems = allItemsQuery.data!.filter((item) => {
          const searchText = `${item.title} ${item.summary || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
          return region.filterTokens.some((token) => matchesRegionToken(searchText, token));
        });
        
        if (regionItems.length > 0) {
          const categoryCounts: Record<string, number> = {};
          regionItems.forEach((item) => {
            const searchText = `${item.title} ${item.summary || ""} ${(item.tags || []).join(" ")}`;
            const category = getCategoryForItem(searchText);
            if (category) {
              categoryCounts[category] = (categoryCounts[category] || 0) + 1;
            }
          });
          if (Object.keys(categoryCounts).length > 0) {
            acc[region.id] = categoryCounts;
          }
        }
        return acc;
      }, {} as Record<string, Record<string, number>>)
    : {};

  const refreshMutation = useMutation({
    mutationFn: async (params: { sourceId?: string; force?: boolean }) => {
      return apiRequest("POST", "/api/refresh", params);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sources"] });
      queryClient.invalidateQueries({ queryKey: ["/api/items"] });
    },
  });

  const handleRefreshAll = () => {
    refreshMutation.mutate({ force: true });
  };

  const handleRefreshSource = (sourceId: string) => {
    refreshMutation.mutate({ sourceId, force: true });
  };

  const handleApplyFilters = () => {
    setAppliedFilters({
      sourceId: selectedSource,
      q: searchQuery,
      region: selectedRegion,
      category: selectedCategory,
      dateRange: selectedDateRange,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleApplyFilters();
    }
  };

  const handleCategoryClick = (filterQuery: string, categoryId: string) => {
    if (appliedFilters.category === categoryId) {
      setSearchQuery("");
      setSelectedRegion(null);
      setSelectedCategory("all");
      setAppliedFilters({ sourceId: "all", q: "", region: null, category: "all", dateRange: appliedFilters.dateRange });
    } else {
      setSearchQuery(filterQuery);
      setSelectedSource("all");
      setSelectedRegion(null);
      setSelectedCategory(categoryId);
      setAppliedFilters({ sourceId: "all", q: filterQuery, region: null, category: categoryId, dateRange: appliedFilters.dateRange });
    }
    document.getElementById("sources-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleRegionClick = (regionId: string) => {
    if (selectedRegion === regionId) {
      setSelectedRegion(null);
      setAppliedFilters((prev) => ({ ...prev, region: null }));
    } else {
      setSelectedRegion(regionId);
      setAppliedFilters((prev) => ({ ...prev, region: regionId }));
    }
    document.getElementById("items-feed-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleClearRegion = () => {
    setSelectedRegion(null);
    setAppliedFilters((prev) => ({ ...prev, region: null }));
  };

  const handleClearAllFilters = () => {
    setSearchQuery("");
    setSelectedSource("all");
    setSelectedRegion(null);
    setSelectedCategory("all");
    setSelectedDateRange("all");
    setAppliedFilters({ sourceId: "all", q: "", region: null, category: "all", dateRange: "all" });
  };

  const applyQuickFilter = (filters: { category?: string; q?: string; region?: string }) => {
    const newFilters = {
      sourceId: "all",
      q: filters.q || "",
      region: filters.region || null,
      category: filters.category || "all",
      dateRange: selectedDateRange,
    };
    setSearchQuery(filters.q || "");
    setSelectedSource("all");
    setSelectedRegion(filters.region || null);
    setSelectedCategory(filters.category || "all");
    setAppliedFilters(newFilters);
  };

  const lastRefreshed = sourcesQuery.data?.reduce((latest, source) => {
    if (!source.lastFetchedAt) return latest;
    const date = new Date(source.lastFetchedAt);
    return date > latest ? date : latest;
  }, new Date(0));

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" data-testid="button-nav-menu">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[280px]">
                  <SheetHeader>
                    <SheetTitle>
                      <img 
                        src={logoImage} 
                        alt="Get US Alerts" 
                        className="h-12 w-auto" 
                      />
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="mt-6 flex flex-col gap-2">
                    <Link href="/" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-home">
                      Home
                    </Link>
                    <Link href="/preparedness-tools" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-preparedness">
                      Preparedness Tools
                    </Link>
                    <Link href="/sms-alerts" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-sms">
                      SMS Alerts
                    </Link>
                    <Link href="/about" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-about">
                      About
                    </Link>
                    <Link href="/ai-transparency" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-ai-transparency">
                      AI Transparency
                    </Link>
                    <Link href="/faqs" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-faqs">
                      FAQs
                    </Link>
                    <div className="border-t my-2" />
                    <Link href="/terms" className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground rounded-md hover-elevate" data-testid="nav-link-terms">
                      Terms of Use
                    </Link>
                    <Link href="/privacy" className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground rounded-md hover-elevate" data-testid="nav-link-privacy">
                      Privacy Policy
                    </Link>
                    <Link href="/disclaimer" className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground rounded-md hover-elevate" data-testid="nav-link-disclaimer">
                      Disclaimer
                    </Link>
                  </nav>
                </SheetContent>
              </Sheet>
              <Link href="/">
                <img 
                  src={logoImage} 
                  alt="Get US Alerts" 
                  className="h-20 w-auto" 
                  data-testid="img-logo"
                />
              </Link>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              {lastRefreshed && lastRefreshed.getTime() > 0 && (
                <span className="text-xs text-muted-foreground" data-testid="text-last-refreshed">
                  Last refreshed:{" "}
                  {formatDistanceToNow(lastRefreshed, { addSuffix: true })}
                </span>
              )}
              <Button
                onClick={handleRefreshAll}
                disabled={refreshMutation.isPending}
                data-testid="button-refresh-all"
              >
                <RefreshCw
                  className={`w-4 h-4 mr-2 ${refreshMutation.isPending ? "animate-spin" : ""}`}
                />
                Refresh All (Force)
              </Button>
            </div>
          </div>
        </div>
      </header>

      <HeroSection />
      <AlertCategoriesSection 
        onCategoryClick={handleCategoryClick}
        activeCategory={appliedFilters.category}
      />

      <div id="map-section">
        <MapFilter
          selectedRegion={selectedRegion}
          onRegionClick={handleRegionClick}
          onClearRegion={handleClearRegion}
          alertCounts={alertCounts}
          alertCategoriesByRegion={alertCategoriesByRegion}
          categoryColors={categoryColors}
        />
      </div>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-8 space-y-8" id="sources-section">
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-medium">Data Sources</h2>
          </div>
          <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {sourcesQuery.isLoading ? (
              <>
                <SourceCardSkeleton />
                <SourceCardSkeleton />
                <SourceCardSkeleton />
                <SourceCardSkeleton />
                <SourceCardSkeleton />
                <SourceCardSkeleton />
              </>
            ) : sourcesQuery.data?.length ? (
              sourcesQuery.data.map((source) => (
                <SourceCard
                  key={source.id}
                  source={source}
                  onRefresh={handleRefreshSource}
                  isRefreshing={refreshMutation.isPending}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-8 text-muted-foreground">
                No sources configured
              </div>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-muted-foreground" />
            <h2 className="text-lg font-medium">Filters</h2>
          </div>
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Alert Type</label>
                  <Select
                    value={selectedCategory}
                    onValueChange={(val) => {
                      setSelectedCategory(val);
                      if (val !== "all") {
                        const cat = alertCategories.find(c => c.id === val);
                        if (cat) setSearchQuery(cat.filterQuery);
                      } else {
                        setSearchQuery("");
                      }
                    }}
                  >
                    <SelectTrigger data-testid="select-category-filter">
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {alertCategories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                          <SelectItem key={cat.id} value={cat.id}>
                            <span className="flex items-center gap-2">
                              <Icon className={`w-4 h-4 ${cat.color}`} />
                              {cat.title}
                            </span>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">State / Territory</label>
                  <Select
                    value={selectedRegion || "all"}
                    onValueChange={(val) => setSelectedRegion(val === "all" ? null : val)}
                  >
                    <SelectTrigger data-testid="select-region-filter">
                      <SelectValue placeholder="All Regions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Regions</SelectItem>
                      {regions.map((region) => (
                        <SelectItem key={region.id} value={region.id}>
                          {region.name} ({region.id})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Data Source</label>
                  <Select
                    value={selectedSource}
                    onValueChange={setSelectedSource}
                  >
                    <SelectTrigger data-testid="select-source-filter">
                      <SelectValue placeholder="All Sources" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sources</SelectItem>
                      {sourcesQuery.data?.map((source) => (
                        <SelectItem key={source.id} value={source.id}>
                          {source.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Date Range</label>
                  <Select
                    value={selectedDateRange}
                    onValueChange={setSelectedDateRange}
                  >
                    <SelectTrigger data-testid="select-date-filter">
                      <SelectValue placeholder="All time" />
                    </SelectTrigger>
                    <SelectContent>
                      {DATE_RANGES.map((range) => (
                        <SelectItem key={range.value} value={range.value}>
                          {range.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <Input
                      type="search"
                      placeholder="Keyword search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="pl-9"
                      data-testid="input-search"
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="default"
                      onClick={handleApplyFilters}
                      data-testid="button-apply-filters"
                    >
                      Apply Filters
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleClearAllFilters}
                      data-testid="button-clear-filters"
                    >
                      Clear Filters
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember-filters"
                      checked={rememberFilters}
                      onCheckedChange={(checked) => handleToggleRememberFilters(checked === true)}
                      data-testid="checkbox-remember-filters"
                    />
                    <label
                      htmlFor="remember-filters"
                      className="text-sm text-muted-foreground cursor-pointer select-none"
                    >
                      Remember my filters
                    </label>
                  </div>
                </div>
                {hasActiveFilters && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-muted-foreground">Active:</span>
                    {appliedFilters.category !== "all" && (
                      <Badge
                        variant="secondary"
                        className="text-xs cursor-pointer"
                        onClick={() => {
                          setSelectedCategory("all");
                          setSearchQuery("");
                          setAppliedFilters((prev) => ({ ...prev, category: "all", q: "" }));
                        }}
                        data-testid="chip-filter-category"
                      >
                        {alertCategories.find(c => c.id === appliedFilters.category)?.title || appliedFilters.category}
                        <span className="ml-1">&times;</span>
                      </Badge>
                    )}
                    {appliedFilters.region && (
                      <Badge
                        variant="secondary"
                        className="text-xs cursor-pointer"
                        onClick={() => {
                          setSelectedRegion(null);
                          setAppliedFilters((prev) => ({ ...prev, region: null }));
                        }}
                        data-testid="chip-filter-region"
                      >
                        {regions.find(r => r.id === appliedFilters.region)?.name || appliedFilters.region}
                        <span className="ml-1">&times;</span>
                      </Badge>
                    )}
                    {appliedFilters.sourceId !== "all" && (
                      <Badge
                        variant="secondary"
                        className="text-xs cursor-pointer"
                        onClick={() => {
                          setSelectedSource("all");
                          setAppliedFilters((prev) => ({ ...prev, sourceId: "all" }));
                        }}
                        data-testid="chip-filter-source"
                      >
                        {sourcesQuery.data?.find((s) => s.id === appliedFilters.sourceId)?.label || appliedFilters.sourceId}
                        <span className="ml-1">&times;</span>
                      </Badge>
                    )}
                    {appliedFilters.q && appliedFilters.category === "all" && (
                      <Badge
                        variant="secondary"
                        className="text-xs cursor-pointer"
                        onClick={() => {
                          setSearchQuery("");
                          setAppliedFilters((prev) => ({ ...prev, q: "" }));
                        }}
                        data-testid="chip-filter-search"
                      >
                        Search: "{appliedFilters.q}"
                        <span className="ml-1">&times;</span>
                      </Badge>
                    )}
                    {appliedFilters.dateRange !== "all" && (
                      <Badge
                        variant="secondary"
                        className="text-xs cursor-pointer"
                        onClick={() => {
                          setSelectedDateRange("all");
                          setAppliedFilters((prev) => ({ ...prev, dateRange: "all" }));
                        }}
                        data-testid="chip-filter-date"
                      >
                        {DATE_RANGES.find(r => r.value === appliedFilters.dateRange)?.label || appliedFilters.dateRange}
                        <span className="ml-1">&times;</span>
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </section>

        {hasActiveFilters ? (
          <section className="space-y-4" id="items-feed-section">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="text-lg font-medium">Items Feed</h2>
              <div className="flex items-center gap-3 flex-wrap">
                {filteredItems.length > 0 && (
                  <span className="text-sm text-muted-foreground" data-testid="text-items-count">
                    Showing {displayLimit === 0 ? filteredItems.length : Math.min(displayLimit, filteredItems.length)} of {filteredItems.length}
                  </span>
                )}
                <Select
                  value={String(displayLimit)}
                  onValueChange={(val) => setDisplayLimit(Number(val))}
                >
                  <SelectTrigger className="w-28" data-testid="select-display-limit">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DISPLAY_LIMITS.map((limit) => (
                      <SelectItem key={limit} value={String(limit)}>
                        {limit === 0 ? "Show all" : `${limit} items`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="max-w-4xl space-y-4">
              {itemsQuery.isLoading ? (
                <>
                  <ItemCardSkeleton />
                  <ItemCardSkeleton />
                  <ItemCardSkeleton />
                </>
              ) : filteredItems.length ? (
                <>
                  {(displayLimit === 0 ? filteredItems : filteredItems.slice(0, displayLimit)).map((item) => (
                    <ItemCard key={item.id} item={item} />
                  ))}
                  {displayLimit > 0 && filteredItems.length > displayLimit && (
                    <div className="flex justify-center pt-2">
                      <Button
                        variant="outline"
                        onClick={() => setDisplayLimit((prev) => Math.min(prev + 5, filteredItems.length))}
                        data-testid="button-show-more"
                      >
                        Show More
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <Card>
                  <CardContent className="py-12 text-center">
                    <div className="space-y-4">
                      <Search className="w-10 h-10 mx-auto text-muted-foreground opacity-50" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium">No alerts match your filters</p>
                        <p className="text-xs text-muted-foreground">
                          Try broadening your selection or clearing one of the filters.
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        onClick={handleClearAllFilters}
                        data-testid="button-clear-filters"
                      >
                        Clear Filters
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </section>
        ) : (
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-medium">Items Feed</h2>
            </div>
            <Card>
              <CardContent className="py-10">
                <div className="max-w-md mx-auto text-center space-y-6">
                  <div className="space-y-2">
                    <Filter className="w-10 h-10 mx-auto text-muted-foreground opacity-50" />
                    <h3 className="text-base font-medium">Choose a filter to view alerts</h3>
                    <p className="text-sm text-muted-foreground">
                      Select an alert type, state/territory, data source, or search term to begin.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">Try one of these</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => applyQuickFilter({ category: "weather", q: "weather" })}
                        data-testid="button-quick-weather"
                      >
                        <WiHurricane className="w-4 h-4 mr-1.5 text-amber-500" />
                        Weather Alerts (US)
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => applyQuickFilter({ category: "airspace", q: "TFR" })}
                        data-testid="button-quick-airspace"
                      >
                        <GiAirplaneDeparture className="w-4 h-4 mr-1.5 text-blue-500" />
                        Airspace Restrictions
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => applyQuickFilter({ region: "PR" })}
                        data-testid="button-quick-pr"
                      >
                        <GiIsland className="w-4 h-4 mr-1.5 text-teal-500" />
                        Puerto Rico
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => applyQuickFilter({ region: "VI" })}
                        data-testid="button-quick-vi"
                      >
                        <GiEagleEmblem className="w-4 h-4 mr-1.5 text-purple-500" />
                        US Virgin Islands
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => applyQuickFilter({ q: "travel advisory" })}
                        data-testid="button-quick-travel"
                      >
                        <MdTravelExplore className="w-4 h-4 mr-1.5 text-green-500" />
                        Travel Advisory
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        )}
      </main>

      <footer className="border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 pb-16 space-y-4">
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <Link href="/about" className="text-muted-foreground hover:text-foreground" data-testid="link-about">About</Link>
            <Link href="/terms" className="text-muted-foreground hover:text-foreground" data-testid="link-terms">Terms of Use</Link>
            <Link href="/privacy" className="text-muted-foreground hover:text-foreground" data-testid="link-privacy">Privacy</Link>
            <Link href="/disclaimer" className="text-muted-foreground hover:text-foreground" data-testid="link-disclaimer">Disclaimer</Link>
            <Link href="/faqs" className="text-muted-foreground hover:text-foreground" data-testid="link-faqs">FAQs</Link>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Get US Alerts is an independent informational website and is not affiliated with or endorsed by any U.S. government agency. All alerts and advisories displayed on this site are sourced from official public government feeds and are provided for informational purposes only. For official instructions or emergency actions, always follow guidance from local, state, or federal authorities.
          </p>
        </div>
      </footer>

      <AIChatDrawer filters={appliedFilters} />
    </div>
  );
}
