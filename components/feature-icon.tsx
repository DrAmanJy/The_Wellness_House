"use client";

import React from "react";
import {
  ShieldCheck,
  Sparkles,
  Zap,
  Leaf,
  Smile,
  Heart,
  Eye,
  Droplets,
  Pill,
  Brain,
  Sun,
  CheckCircle2,
  Bone,
} from "lucide-react";
import type { FeatureIconKey } from "@/lib/product-detail-data";

export const FeatureIcon: React.FC<{
  name: FeatureIconKey;
  className?: string;
}> = ({ name, className = "w-5 h-5" }) => {
  switch (name) {
    case "shield":
      return <ShieldCheck className={className} />;
    case "bone":
      return <Bone className={className} />;
    case "zap":
      return <Zap className={className} />;
    case "leaf":
      return <Leaf className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "smile":
      return <Smile className={className} />;
    case "heart":
      return <Heart className={className} />;
    case "eye":
      return <Eye className={className} />;
    case "droplets":
      return <Droplets className={className} />;
    case "pill":
      return <Pill className={className} />;
    case "brain":
      return <Brain className={className} />;
    case "sun":
      return <Sun className={className} />;
    case "check":
      return <CheckCircle2 className={className} />;
  }
};
