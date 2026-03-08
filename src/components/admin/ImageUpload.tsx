import { useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, X, Image as ImageIcon, Loader2 } from "lucide-react";

type ImageUploadProps = {
  bucket: "food-images" | "chef-images";
  currentUrl: string;
  onUrlChange: (url: string) => void;
  label?: string;
};

const ImageUpload = ({ bucket, currentUrl, onUrlChange, label = "Image" }: ImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const upload = async (file: File) => {
    setError("");
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5MB");
      return;
    }

    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file);
    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    onUrlChange(data.publicUrl);
    setUploading(false);
  };

  const clear = () => {
    onUrlChange("");
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>

      {/* Preview */}
      {currentUrl && (
        <div className="relative w-full h-32 rounded-lg overflow-hidden bg-muted border border-border/50">
          <img src={currentUrl} alt="Preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={clear}
            className="absolute top-1.5 right-1.5 p-1 rounded-full bg-foreground/70 text-background hover:bg-foreground/90 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Upload button */}
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-lg text-xs flex-1"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
        >
          {uploading ? (
            <><Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> Uploading…</>
          ) : (
            <><Upload className="w-3.5 h-3.5 mr-1.5" /> Upload Image</>
          )}
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) upload(file);
          }}
        />
      </div>

      {/* Or paste URL */}
      <div className="flex items-center gap-2">
        <div className="flex-1 h-px bg-border" />
        <span className="text-[10px] text-muted-foreground font-body">or paste URL</span>
        <div className="flex-1 h-px bg-border" />
      </div>
      <Input
        value={currentUrl}
        onChange={(e) => onUrlChange(e.target.value)}
        placeholder="https://..."
        className="text-xs"
      />

      {error && <p className="text-destructive text-xs font-body">{error}</p>}
    </div>
  );
};

export default ImageUpload;
