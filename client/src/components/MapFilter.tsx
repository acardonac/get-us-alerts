import { useState, memo, useRef } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import { geoCentroid, geoAlbersUsa } from "d3-geo";
import html2canvas from "html2canvas";
import { regions, type Region } from "@shared/regions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, X, ZoomIn, ZoomOut, Share2, Download, Copy, Check } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";

const USA_TOPO_JSON = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

const stateIdToAbbr: Record<string, string> = {
  "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA",
  "08": "CO", "09": "CT", "10": "DE", "11": "DC", "12": "FL",
  "13": "GA", "15": "HI", "16": "ID", "17": "IL", "18": "IN",
  "19": "IA", "20": "KS", "21": "KY", "22": "LA", "23": "ME",
  "24": "MD", "25": "MA", "26": "MI", "27": "MN", "28": "MS",
  "29": "MO", "30": "MT", "31": "NE", "32": "NV", "33": "NH",
  "34": "NJ", "35": "NM", "36": "NY", "37": "NC", "38": "ND",
  "39": "OH", "40": "OK", "41": "OR", "42": "PA", "44": "RI",
  "45": "SC", "46": "SD", "47": "TN", "48": "TX", "49": "UT",
  "50": "VT", "51": "VA", "53": "WA", "54": "WV", "55": "WI",
  "56": "WY", "72": "PR", "78": "VI",
};

const HOVER_COLOR = "hsl(var(--foreground) / 0.2)";

const territoryMarkers = [
  { id: "PR", name: "Puerto Rico", coordinates: [-66.5, 18.2] as [number, number] },
  { id: "VI", name: "U.S. Virgin Islands", coordinates: [-64.8, 18.3] as [number, number] },
  { id: "GU", name: "Guam", coordinates: [144.8, 13.4] as [number, number] },
  { id: "AS", name: "American Samoa", coordinates: [-170.7, -14.3] as [number, number] },
  { id: "MP", name: "Northern Mariana Islands", coordinates: [145.7, 15.2] as [number, number] },
];


interface MapFilterProps {
  selectedRegion: string | null;
  onRegionClick: (regionId: string) => void;
  onClearRegion: () => void;
  alertCounts?: Record<string, number>;
  alertCategoriesByRegion?: Record<string, Record<string, number>>;
  categoryColors?: Record<string, string>;
}

const categoryLabels: Record<string, string> = {
  airspace: "Airspace",
  weather: "Weather",
  travel: "Travel",
  foreign: "Foreign",
  regional: "Regional",
  "public-safety": "Public Safety",
  critical: "Critical",
  infrastructure: "Infrastructure",
};

function MapFilterComponent({
  selectedRegion,
  onRegionClick,
  onClearRegion,
  alertCounts = {},
  alertCategoriesByRegion = {},
  categoryColors = {},
}: MapFilterProps) {
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState<[number, number]>([-96, 38]);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const selectedRegionData = selectedRegion
    ? regions.find((r) => r.id === selectedRegion)
    : null;

  const captureMapScreenshot = async (): Promise<Blob | null> => {
    if (!mapContainerRef.current) return null;
    setIsCapturing(true);
    try {
      const canvas = await html2canvas(mapContainerRef.current, {
        backgroundColor: null,
        scale: 2,
        logging: false,
        useCORS: true,
      });
      return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), "image/png");
      });
    } catch (error) {
      console.error("Failed to capture screenshot:", error);
      return null;
    } finally {
      setIsCapturing(false);
    }
  };

  const handleCopyToClipboard = async () => {
    const blob = await captureMapScreenshot();
    if (!blob) {
      toast({ title: "Failed to capture map", variant: "destructive" });
      return;
    }
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      toast({ title: "Map copied to clipboard" });
    } catch (error) {
      toast({ title: "Failed to copy to clipboard", variant: "destructive" });
    }
  };

  const handleDownload = async () => {
    const blob = await captureMapScreenshot();
    if (!blob) {
      toast({ title: "Failed to capture map", variant: "destructive" });
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `us-alerts-map-${selectedRegion || "all"}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({ title: "Map downloaded" });
  };

  const handleNativeShare = async () => {
    const blob = await captureMapScreenshot();
    if (!blob) {
      toast({ title: "Failed to capture map", variant: "destructive" });
      return;
    }
    const file = new File([blob], `us-alerts-map-${selectedRegion || "all"}.png`, {
      type: "image/png",
    });
    
    if (typeof navigator === "undefined" || !("share" in navigator)) {
      toast({ title: "Sharing not supported on this device", variant: "destructive" });
      return;
    }
    
    const canShareFiles = typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });
    
    try {
      if (canShareFiles) {
        await navigator.share({
          title: "US Alerts Map",
          text: selectedRegion
            ? `Check out alerts for ${selectedRegionData?.name || selectedRegion}`
            : "Check out the US Alerts Map",
          files: [file],
        });
      } else {
        await navigator.share({
          title: "US Alerts Map",
          text: selectedRegion
            ? `Check out alerts for ${selectedRegionData?.name || selectedRegion}`
            : "Check out the US Alerts Map",
          url: window.location.href,
        });
        toast({ title: "Link shared (image sharing not supported)" });
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        toast({ title: "Failed to share", variant: "destructive" });
      }
    }
  };

  const getStateStyle = (geoId: string) => {
    const abbr = stateIdToAbbr[geoId];
    const isSelected = selectedRegion === abbr;
    
    const getFillColor = () => {
      if (isSelected) return "hsl(var(--primary))";
      return "hsl(var(--muted))";
    };

    return {
      default: {
        fill: getFillColor(),
        stroke: "hsl(var(--foreground) / 0.3)",
        strokeWidth: 1,
        outline: "none",
        transition: "fill 0.2s ease",
      },
      hover: {
        fill: isSelected
          ? "hsl(var(--primary))"
          : HOVER_COLOR,
        stroke: "hsl(var(--foreground) / 0.5)",
        strokeWidth: 1.5,
        outline: "none",
        cursor: "pointer",
      },
      pressed: {
        fill: "hsl(var(--primary))",
        stroke: "hsl(var(--foreground) / 0.5)",
        strokeWidth: 1.5,
        outline: "none",
      },
    };
  };

  const getAllCategoryIds = (abbr: string): string[] => {
    const categories = alertCategoriesByRegion[abbr];
    if (!categories) return [];
    return Object.keys(categories);
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev * 1.5, 8));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev / 1.5, 1));
  };

  const territories: Region[] = regions.filter((r) => r.type === "territory");

  return (
    <section className="py-8 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-lg">Filter by Location</CardTitle>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {selectedRegionData && (
                  <>
                    <Badge variant="default" className="text-sm">
                      {selectedRegionData.name}
                    </Badge>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={onClearRegion}
                      data-testid="button-clear-region"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Clear
                    </Button>
                  </>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={isCapturing}
                      data-testid="button-share-map"
                    >
                      <Share2 className="w-4 h-4 mr-1" />
                      Share
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem 
                      onClick={handleCopyToClipboard}
                      data-testid="menu-item-copy-map"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy to clipboard
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={handleDownload}
                      data-testid="menu-item-download-map"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download image
                    </DropdownMenuItem>
                    {typeof navigator !== "undefined" && "share" in navigator && (
                      <DropdownMenuItem 
                        onClick={handleNativeShare}
                        data-testid="menu-item-share-map"
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        Share...
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Click a state or territory to filter alerts by location
            </p>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="relative">
              <div className="absolute top-2 right-2 z-10 flex flex-col gap-1">
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleZoomIn}
                  data-testid="button-zoom-in"
                >
                  <ZoomIn className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleZoomOut}
                  data-testid="button-zoom-out"
                >
                  <ZoomOut className="w-4 h-4" />
                </Button>
              </div>
              <div
                ref={mapContainerRef}
                className="w-full aspect-[2/1] rounded-md overflow-hidden bg-background border relative"
                data-testid="map-container"
              >
                <ComposableMap
                  projection="geoAlbersUsa"
                  projectionConfig={{
                    scale: 1000,
                  }}
                  style={{ width: "100%", height: "100%" }}
                >
                  <ZoomableGroup
                    zoom={zoom}
                    center={center}
                    onMoveEnd={(position) => {
                      setCenter(position.coordinates as [number, number]);
                      setZoom(position.zoom);
                    }}
                  >
                    <Geographies geography={USA_TOPO_JSON}>
                      {({ geographies, projection }) => {
                        const proj = projection || geoAlbersUsa().scale(1000).translate([400, 250]);
                        
                        return (
                          <>
                            {geographies.map((geo) => {
                              const geoId = geo.id as string;
                              const abbr = stateIdToAbbr[geoId];
                              const region = regions.find((r) => r.id === abbr);

                              if (!region) return null;
                              
                              return (
                                <Geography
                                  key={geo.rsmKey}
                                  geography={geo}
                                  style={getStateStyle(geoId)}
                                  onClick={() => onRegionClick(abbr)}
                                  onMouseEnter={(e: React.MouseEvent) => {
                                    setHoveredState(abbr);
                                    setTooltipPos({ x: e.clientX, y: e.clientY });
                                  }}
                                  onMouseMove={(e: React.MouseEvent) => {
                                    setTooltipPos({ x: e.clientX, y: e.clientY });
                                  }}
                                  onMouseLeave={() => {
                                    setHoveredState(null);
                                    setTooltipPos(null);
                                  }}
                                  data-testid={`map-state-${abbr}`}
                                />
                              );
                            })}
                            
                            {geographies.map((geo) => {
                              const geoId = geo.id as string;
                              const abbr = stateIdToAbbr[geoId];
                              const categories = getAllCategoryIds(abbr);
                              
                              if (!categories || categories.length === 0) return null;
                              
                              const centroid = geoCentroid(geo);
                              const projected = proj(centroid);
                              
                              if (!projected) return null;
                              
                              const [cx, cy] = projected;
                              const indicatorRadius = 4;
                              const spacing = 10;
                              const limitedCategories = categories.slice(0, 3);
                              const startX = cx - ((limitedCategories.length - 1) * spacing) / 2;
                              
                              return (
                                <g key={`indicators-${abbr}`} style={{ pointerEvents: "none" }}>
                                  {limitedCategories.map((catId, idx) => (
                                    <circle
                                      key={catId}
                                      cx={startX + idx * spacing}
                                      cy={cy}
                                      r={indicatorRadius}
                                      fill={categoryColors[catId] || "#888"}
                                      stroke="white"
                                      strokeWidth={1}
                                      data-testid={`indicator-${abbr}-${catId}`}
                                    />
                                  ))}
                                  {categories.length > 3 && (
                                    <text
                                      x={startX + 3 * spacing}
                                      y={cy + 3}
                                      fontSize={8}
                                      fill="hsl(var(--foreground))"
                                      style={{ pointerEvents: "none" }}
                                    >
                                      +{categories.length - 3}
                                    </text>
                                  )}
                                </g>
                              );
                            })}
                          </>
                        );
                      }}
                    </Geographies>
                  </ZoomableGroup>
                </ComposableMap>
                
                {hoveredState && tooltipPos && (
                  <div
                    className="fixed z-50 px-3 py-2 bg-popover text-popover-foreground border rounded-md shadow-md pointer-events-none"
                    style={{
                      left: tooltipPos.x + 10,
                      top: tooltipPos.y + 10,
                    }}
                  >
                    <div className="space-y-1">
                      <p className="font-medium">{regions.find(r => r.id === hoveredState)?.name || hoveredState}</p>
                      {(() => {
                        const stateCategories = getAllCategoryIds(hoveredState);
                        return stateCategories && stateCategories.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {stateCategories.map((catId) => (
                              <span
                                key={catId}
                                className="inline-flex items-center gap-1 text-xs"
                              >
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: categoryColors[catId] || "#888" }}
                                />
                                {categoryLabels[catId] || catId}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-muted-foreground">No active alerts</p>
                        );
                      })()}
                    </div>
                  </div>
                )}
                
                <div className="absolute bottom-2 right-2 flex gap-1">
                  {territoryMarkers.filter(t => t.id === "PR" || t.id === "VI").map((territory) => {
                    const isSelected = selectedRegion === territory.id;
                    const terrCategories = getAllCategoryIds(territory.id);
                    return (
                      <Tooltip key={territory.id}>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => onRegionClick(territory.id)}
                            className="group flex flex-col items-center p-1 rounded transition-colors"
                            style={{
                              backgroundColor: isSelected ? "hsl(var(--primary))" : "hsl(var(--muted))",
                            }}
                            onMouseEnter={(e) => {
                              if (!isSelected) {
                                e.currentTarget.style.backgroundColor = HOVER_COLOR;
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (!isSelected) {
                                e.currentTarget.style.backgroundColor = "hsl(var(--muted))";
                              }
                            }}
                            data-testid={`map-territory-${territory.id}`}
                          >
                            <div className="relative">
                              <svg width="32" height="24" viewBox="0 0 32 24">
                                <rect
                                  x="2"
                                  y="2"
                                  width="28"
                                  height="20"
                                  rx="2"
                                  fill="transparent"
                                  stroke="hsl(var(--foreground) / 0.3)"
                                  strokeWidth="1"
                                />
                                {(() => {
                                  if (!terrCategories || terrCategories.length === 0) return null;
                                  const limited = terrCategories.slice(0, 3);
                                  const startX = 16 - ((limited.length - 1) * 6) / 2;
                                  return limited.map((catId, idx) => (
                                    <circle
                                      key={catId}
                                      cx={startX + idx * 6}
                                      cy={12}
                                      r={3}
                                      fill={categoryColors[catId] || "#888"}
                                      stroke="white"
                                      strokeWidth={0.5}
                                    />
                                  ));
                                })()}
                              </svg>
                            </div>
                            <span 
                              className="text-xs font-medium mt-0.5"
                              style={{
                                color: isSelected ? "hsl(var(--primary-foreground))" : "hsl(var(--foreground))",
                              }}
                            >
                              {territory.id}
                            </span>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <div className="space-y-1">
                            <p className="font-medium">{territory.name}</p>
                            {terrCategories && terrCategories.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {terrCategories.map((catId) => (
                                  <span
                                    key={catId}
                                    className="inline-flex items-center gap-1 text-xs"
                                  >
                                    <span
                                      className="w-2 h-2 rounded-full"
                                      style={{ backgroundColor: categoryColors[catId] || "#888" }}
                                    />
                                    {categoryLabels[catId] || catId}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <p className="text-xs text-muted-foreground">No active alerts</p>
                            )}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-start gap-6">
              <div>
                <p className="text-sm font-medium mb-2">Alert Categories</p>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(categoryLabels).map(([id, label]) => (
                    <span
                      key={id}
                      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
                    >
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: categoryColors[id] || "#888" }}
                      />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm font-medium mb-2">Other Territories</p>
              <div className="flex gap-2 flex-wrap">
                {territories.filter(t => t.id !== "PR" && t.id !== "VI").map((territory) => (
                  <Button
                    key={territory.id}
                    variant={selectedRegion === territory.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => onRegionClick(territory.id)}
                    data-testid={`button-territory-${territory.id}`}
                  >
                    {territory.name}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

export const MapFilter = memo(MapFilterComponent);
