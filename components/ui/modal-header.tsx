"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Languages } from "lucide-react";

interface ModalHeaderProps {
  name: string;
  imageUrl?: string;
  jobTitle?: string;
  location?: string;
  timezone?: string;
  languages?: string[];
  description?: string;
  tags?: string[];
}

export function ModalHeader({
  name,
  imageUrl,
  jobTitle,
  location,
  timezone,
  languages = [],
  description,
  tags = [],
}: ModalHeaderProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
      {/* Avatar */}
      <Avatar className="w-16 h-16 sm:w-20 sm:h-20 border border-border shrink-0">
        <AvatarImage
          src={imageUrl}
          alt={`${name} profile picture`}
          className="object-cover"
        />
        <AvatarFallback className="bg-primary/10 text-primary text-lg sm:text-xl">
          {getInitials(name)}
        </AvatarFallback>
      </Avatar>

      {/* Info */}
      <div className="flex flex-col gap-2 min-w-0 flex-1 text-center sm:text-left">
        {/* Name & Job Title */}
        <div>
          <h3 className="text-lg sm:text-xl font-semibold">{name}</h3>
          {jobTitle && (
            <p className="text-sm font-medium text-muted-foreground">{jobTitle}</p>
          )}
        </div>

        {/* Languages */}
        {languages.length > 0 && (
          <div className="flex items-center justify-center sm:justify-start gap-1 text-sm text-muted-foreground">
            <Languages className="w-3.5 h-3.5" />
            {languages.join(", ")}
          </div>
        )}

        {/* Location & Timezone */}
        {(location || timezone) && (
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {location}
              </span>
            )}
            {timezone && (
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {timezone}
              </span>
            )}
          </div>
        )}

        {/* Description */}
        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
            {tags.map((tag, index) => (
              <Badge
                key={index}
                variant="outline"
                className="bg-primary/10 text-primary text-xs py-0.5 px-2 rounded-md"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
