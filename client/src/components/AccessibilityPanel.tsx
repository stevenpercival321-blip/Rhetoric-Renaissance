import { useState } from "react";
import { useAccessibility } from "@/hooks/useAccessibility";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Accessibility, RotateCcw } from "lucide-react";

export default function AccessibilityPanel() {
  const { settings, updateSetting, resetSettings } = useAccessibility();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-foreground"
          data-testid="button-accessibility"
          aria-label="Accessibility settings"
        >
          <Accessibility className="w-5 h-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="readable-box max-w-md">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl flex items-center gap-2">
            <Accessibility className="w-5 h-5" />
            Reading Aids
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-3">
            <Label className="text-base font-semibold">Text Size</Label>
            <Select
              value={settings.fontSize}
              onValueChange={(value) => updateSetting("fontSize", value as "normal" | "large" | "extra-large")}
            >
              <SelectTrigger data-testid="select-font-size">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">Normal (16px)</SelectItem>
                <SelectItem value="large">Large (18px)</SelectItem>
                <SelectItem value="extra-large">Extra Large (20px)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-base font-semibold">Line Spacing</Label>
            <Select
              value={settings.lineSpacing}
              onValueChange={(value) => updateSetting("lineSpacing", value as "normal" | "relaxed" | "loose")}
            >
              <SelectTrigger data-testid="select-line-spacing">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">Normal (1.5x)</SelectItem>
                <SelectItem value="relaxed">Relaxed (1.75x)</SelectItem>
                <SelectItem value="loose">Loose (2x)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label className="text-base font-semibold">Dyslexia-Friendly Font</Label>
              <p className="text-sm text-muted-foreground">Uses OpenDyslexic with extra letter spacing</p>
            </div>
            <Switch
              checked={settings.dyslexiaFont}
              onCheckedChange={(checked) => updateSetting("dyslexiaFont", checked)}
              data-testid="switch-dyslexia-font"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label className="text-base font-semibold">High Contrast</Label>
              <p className="text-sm text-muted-foreground">Black text on white background</p>
            </div>
            <Switch
              checked={settings.highContrast}
              onCheckedChange={(checked) => updateSetting("highContrast", checked)}
              data-testid="switch-high-contrast"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label className="text-base font-semibold">Reduce Motion</Label>
              <p className="text-sm text-muted-foreground">Minimise animations</p>
            </div>
            <Switch
              checked={settings.reducedMotion}
              onCheckedChange={(checked) => updateSetting("reducedMotion", checked)}
              data-testid="switch-reduced-motion"
            />
          </div>

          <Button
            variant="outline"
            onClick={resetSettings}
            className="w-full"
            data-testid="button-reset-accessibility"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
