"use client";

import { Play, Pause, Volume2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AudioTrack {
  title: string;
  audioUrl: string;
}

interface AIAudioPlayerProps {
  // Single track props (for backwards compatibility)
  audioUrl?: string;
  title?: string;

  // Multiple tracks props
  tracks?: AudioTrack[];

  // Common props
  artist?: string;
  artistImage?: string;
  visualizerBars?: number;
  showProgress?: boolean;
  showVolume?: boolean;
  demoMode?: boolean;
  demoDuration?: number;
  className?: string;
}

export function AIAudioPlayer({
  audioUrl,
  title = "Audio Track",
  tracks,
  artist = "Unknown Artist",
  artistImage,
  visualizerBars = 32,
  showProgress = true,
  showVolume = true,
  demoMode = true,
  demoDuration = 180, // 3 minutes in seconds
  className
}: AIAudioPlayerProps) {
  // Create tracks array from either tracks prop or single track props
  const audioTracks: AudioTrack[] = tracks || [
    {
      title,
      audioUrl: audioUrl || ""
    }
  ];

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(demoDuration);
  const [volume, setVolume] = useState(0.7);
  const [isClient, setIsClient] = useState(false);
  const [selectedTrackIndex, setSelectedTrackIndex] = useState("0");
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const currentTrack = audioTracks[parseInt(selectedTrackIndex)];

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Reset playback when track changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [selectedTrackIndex]);

  useEffect(() => {
    if (!demoMode) return;

    let intervalId: NodeJS.Timeout;
    if (isPlaying) {
      intervalId = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalId);
  }, [isPlaying, duration, demoMode]);

  useEffect(() => {
    if (!audioRef.current || demoMode) return;

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [demoMode]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handlePlayPause = () => {
    if (demoMode) {
      setIsPlaying(!isPlaying);
      return;
    }

    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return;

    const rect = progressRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;

    setCurrentTime(newTime);

    if (!demoMode && audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);

    if (!demoMode && audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className={cn("w-full max-w-md mx-auto space-y-2 mt-8", className)}>
      {!demoMode && currentTrack.audioUrl && (
        <audio ref={audioRef} src={currentTrack.audioUrl} />
      )}

      {/* Track Info with Select */}
      <div className="text-center space-y-2">
        {audioTracks.length > 1 ? (
          <div className="flex justify-center">
            <Select value={selectedTrackIndex} onValueChange={setSelectedTrackIndex}>
              <SelectTrigger className="w-auto bg-muted border-none hover:bg-muted/80">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {audioTracks.map((track, index) => (
                  <SelectItem key={index} value={index.toString()}>
                    {track.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : (
          <h3 className="font-semibold text-lg text-foreground">
            {currentTrack.title}
          </h3>
        )}

        <p className="text-sm text-muted-foreground">
          {artist}
        </p>
      </div>

      {/* Visualizer */}
      <div className="h-16 flex items-center justify-center gap-0.5 px-4">
        {[...Array(visualizerBars)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "w-1 rounded-full transition-all duration-300",
              isPlaying
                ? "bg-primary animate-pulse"
                : "bg-muted h-2"
            )}
            style={
              isPlaying && isClient
                ? {
                  height: `${10 + Math.random() * 90}%`,
                  animationDelay: `${i * 0.05}s`,
                  animationDuration: "1s"
                }
                : undefined
            }
          />
        ))}
      </div>

      {/* Progress Bar */}
      {showProgress && (
        <div className="space-y-2">
          <div
            ref={progressRef}
            className="h-2 bg-muted rounded-full cursor-pointer relative overflow-hidden"
            onClick={handleProgressClick}
          >
            <div
              className="absolute left-0 top-0 h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      )}

      {/* Controls - Artist Image with Overlay or Standard Button */}
      <div className="flex items-center justify-center space-x-4">
        {artistImage ? (
          <div className="relative w-16 h-16 group">
            <Image
              src={artistImage}
              alt={artist}
              fill
              className="rounded-full object-cover"
            />
            <button
              onClick={handlePlayPause}
              className={cn(
                "absolute inset-0 w-full h-full rounded-full flex items-center justify-center transition-all duration-300",
                isPlaying
                  ? "bg-transparent"
                  : "bg-black/80 hover:bg-black/40"
              )}
            >
              {!isPlaying && (
                <Play className="w-6 h-6 text-white ml-0.5 drop-shadow-lg transition-opacity duration-300" />
              )}
            </button>
          </div>
        ) : (
          <button
            onClick={handlePlayPause}
            className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>
        )}
      </div>

      {/* Volume Control */}
      {showVolume && (
        <div className="flex items-center space-x-2 px-4">
          <Volume2 className="w-4 h-4 text-muted-foreground" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="flex-1 h-1 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <span className="text-xs text-muted-foreground w-10 text-right">
            {Math.round(volume * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}