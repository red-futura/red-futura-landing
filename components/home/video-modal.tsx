"use client"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Play } from "lucide-react"
import { useState } from "react"
import { trackVideoPlay } from "@/services/events"

interface VideoModalProps {
  videoId: string
  thumbnailUrl?: string
}

export default function VideoModal({ videoId, thumbnailUrl }: VideoModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  // Thumbnail por defecto de YouTube
  const defaultThumbnail = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`

  const handleVideoClick = () => {
    trackVideoPlay("hero", { video_id: videoId })
    setIsOpen(true)
  }

  return (
    <>
      {/* Video thumbnail con play button */}
      <button
        onClick={handleVideoClick}
        className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 w-full max-w-md"
      >
        <img src={thumbnailUrl || defaultThumbnail} alt="Video thumbnail" className="w-full h-auto object-cover" />
        {/* Overlay oscuro con efecto hover */}
        <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
          {/* Play button */}
          <div className="bg-redfutura-red rounded-full p-4 group-hover:scale-110 transition-transform duration-300">
            <Play className="h-8 w-8 text-white fill-white" />
          </div>
        </div>
      </button>

      {/* Modal con video */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl w-full p-0 bg-black border-0">
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            {/* 16:9 Aspect Ratio */}
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
