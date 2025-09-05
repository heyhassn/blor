"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Icon } from "@iconify/react"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd"
import { toast } from "sonner"

// Enhanced Multi-Color Gradient Generator
// Full viewport design with multi-color gradient support

export default function GradientCircleGenerator() {
  const [colors, setColors] = useState([
    { id: "1", color: "#bfe9ff", position: 0 },
    { id: "2", color: "#a28bff", position: 60 },
    { id: "3", color: "#ff8fab", position: 100 },
  ])
  const [focalX, setFocalX] = useState(40)
  const [focalY, setFocalY] = useState(30)
  const [blur, setBlur] = useState(8)
  const [presetName, setPresetName] = useState("Soft Tri-Color")
  const [currentPreset, setCurrentPreset] = useState<any>(null)
  const [size, setSize] = useState(400)
  const [colorsExpanded, setColorsExpanded] = useState(true)
  const [adjustmentsExpanded, setAdjustmentsExpanded] = useState(true)
  const [presetsExpanded, setPresetsExpanded] = useState(true)
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const [history, setHistory] = useState<any[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const svgRef = useRef(null)

  const presets = [
    {
      name: "Soft Tri-Color",
      colors: [
        { id: "1", color: "#bfe9ff", position: 0 },
        { id: "2", color: "#a28bff", position: 60 },
        { id: "3", color: "#ff8fab", position: 100 },
      ],
      fx: 40,
      fy: 30,
    },
    {
      name: "Ocean Depths",
      colors: [
        { id: "1", color: "#a8edea", position: 0 },
        { id: "2", color: "#fed6e3", position: 50 },
        { id: "3", color: "#d299c2", position: 100 },
      ],
      fx: 30,
      fy: 70,
    },
    {
      name: "Sunset Vibes",
      colors: [
        { id: "1", color: "#ffd6a5", position: 0 },
        { id: "2", color: "#ff8fab", position: 40 },
        { id: "3", color: "#a28bff", position: 80 },
        { id: "4", color: "#2c3e50", position: 100 },
      ],
      fx: 60,
      fy: 25,
    },
    {
      name: "Forest Dream",
      colors: [
        { id: "1", color: "#a8e6cf", position: 0 },
        { id: "2", color: "#dcedc1", position: 50 },
        { id: "3", color: "#ffd3a5", position: 100 },
      ],
      fx: 55,
      fy: 20,
    },
    {
      name: "Monochrome Elite",
      colors: [
        { id: "1", color: "#ffffff", position: 0 },
        { id: "2", color: "#f8f9fa", position: 20 },
        { id: "3", color: "#e9ecef", position: 50 },
        { id: "4", color: "#6c757d", position: 80 },
        { id: "5", color: "#212529", position: 100 },
      ],
      fx: 45,
      fy: 45,
    },
    {
      name: "Cosmic Purple",
      colors: [
        { id: "1", color: "#667eea", position: 0 },
        { id: "2", color: "#764ba2", position: 50 },
        { id: "3", color: "#f093fb", position: 100 },
      ],
      fx: 35,
      fy: 65,
    },
    {
      name: "Warm Sunset",
      colors: [
        { id: "1", color: "#ff9a9e", position: 0 },
        { id: "2", color: "#fecfef", position: 30 },
        { id: "3", color: "#fecfef", position: 70 },
        { id: "4", color: "#ff9a9e", position: 100 },
      ],
      fx: 50,
      fy: 30,
    },
    {
      name: "Cool Mint",
      colors: [
        { id: "1", color: "#a8edea", position: 0 },
        { id: "2", color: "#fed6e3", position: 100 },
      ],
      fx: 40,
      fy: 40,
    },
    {
      name: "Neon Cyberpunk",
      colors: [
        { id: "1", color: "#ff006e", position: 0 },
        { id: "2", color: "#8338ec", position: 30 },
        { id: "3", color: "#3a86ff", position: 60 },
        { id: "4", color: "#06ffa5", position: 100 },
      ],
      fx: 60,
      fy: 20,
    },
    {
      name: "Golden Hour",
      colors: [
        { id: "1", color: "#ffecd2", position: 0 },
        { id: "2", color: "#fcb69f", position: 100 },
      ],
      fx: 30,
      fy: 70,
    },
    {
      name: "Deep Space",
      colors: [
        { id: "1", color: "#000428", position: 0 },
        { id: "2", color: "#004e92", position: 100 },
      ],
      fx: 50,
      fy: 50,
    },
    {
      name: "Cherry Blossom",
      colors: [
        { id: "1", color: "#ffeef8", position: 0 },
        { id: "2", color: "#f8d7da", position: 30 },
        { id: "3", color: "#f093fb", position: 70 },
        { id: "4", color: "#f093fb", position: 100 },
      ],
      fx: 45,
      fy: 35,
    },
    {
      name: "Electric Teal",
      colors: [
        { id: "1", color: "#667eea", position: 0 },
        { id: "2", color: "#764ba2", position: 100 },
      ],
      fx: 40,
      fy: 60,
    },
    {
      name: "Peach Fuzz",
      colors: [
        { id: "1", color: "#ffb347", position: 0 },
        { id: "2", color: "#ffcc33", position: 50 },
        { id: "3", color: "#ff6b6b", position: 100 },
      ],
      fx: 55,
      fy: 25,
    },
    {
      name: "Arctic Aurora",
      colors: [
        { id: "1", color: "#e0f2f1", position: 0 },
        { id: "2", color: "#b2dfdb", position: 30 },
        { id: "3", color: "#4db6ac", position: 70 },
        { id: "4", color: "#00695c", position: 100 },
      ],
      fx: 30,
      fy: 80,
    },
    {
      name: "Velvet Dreams",
      colors: [
        { id: "1", color: "#ee9ca7", position: 0 },
        { id: "2", color: "#ffdde1", position: 50 },
        { id: "3", color: "#a8e6cf", position: 100 },
      ],
      fx: 65,
      fy: 35,
    },
    {
      name: "Digital Noir",
      colors: [
        { id: "1", color: "#2c3e50", position: 0 },
        { id: "2", color: "#34495e", position: 30 },
        { id: "3", color: "#7f8c8d", position: 70 },
        { id: "4", color: "#bdc3c7", position: 100 },
      ],
      fx: 25,
      fy: 75,
    },
    {
      name: "Tropical Sunset",
      colors: [
        { id: "1", color: "#ff7e5f", position: 0 },
        { id: "2", color: "#feb47b", position: 25 },
        { id: "3", color: "#86a8e7", position: 75 },
        { id: "4", color: "#7f7fd5", position: 100 },
      ],
      fx: 40,
      fy: 20,
    },
    {
      name: "Lavender Mist",
      colors: [
        { id: "1", color: "#e8cbc0", position: 0 },
        { id: "2", color: "#636fa4", position: 100 },
      ],
      fx: 55,
      fy: 45,
    },
    {
      name: "Fire & Ice",
      colors: [
        { id: "1", color: "#ff9a56", position: 0 },
        { id: "2", color: "#ff6b95", position: 50 },
        { id: "3", color: "#c44569", position: 100 },
      ],
      fx: 70,
      fy: 30,
    },
  ]

  useEffect(() => {
    setCurrentPreset(presets[0])
    saveToHistory()
  }, [])

  function saveToHistory() {
    const state = {
      colors: [...colors],
      focalX,
      focalY,
      blur,
      presetName,
      currentPreset,
    }

    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(state)

    // Keep only last 20 states
    if (newHistory.length > 20) {
      newHistory.shift()
    } else {
      setHistoryIndex(historyIndex + 1)
    }

    setHistory(newHistory)
  }

  function undo() {
    if (historyIndex > 0) {
      const prevState = history[historyIndex - 1]
      setColors(prevState.colors)
      setFocalX(prevState.focalX)
      setFocalY(prevState.focalY)
      setBlur(prevState.blur)
      setPresetName(prevState.presetName)
      setCurrentPreset(prevState.currentPreset)
      setHistoryIndex(historyIndex - 1)
    }
  }

  function redo() {
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1]
      setColors(nextState.colors)
      setFocalX(nextState.focalX)
      setFocalY(nextState.focalY)
      setBlur(nextState.blur)
      setPresetName(nextState.presetName)
      setCurrentPreset(nextState.currentPreset)
      setHistoryIndex(historyIndex + 1)
    }
  }

  function copySettings() {
    const settings = {
      colors,
      focalX,
      focalY,
      blur,
    }
    navigator.clipboard.writeText(JSON.stringify(settings, null, 2))
  }

  function randomizeColorsOnly() {
    saveToHistory()
    const randomColors = colors.map((color, i) => ({
      ...color,
      color:
        "#" +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0"),
    }))
    setColors(randomColors)
    setPresetName("Custom Colors")
    setCurrentPreset(null)
  }

  function applyPreset(p: any) {
    saveToHistory()
    setColors(p.colors.map((c: any, i: number) => ({ ...c, id: String(i + 1) })))
    setFocalX(p.fx)
    setFocalY(p.fy)
    setBlur(p.blur)
    setPresetName(p.name)
    setCurrentPreset(p)
  }

  function resetToCurrentPreset() {
    if (currentPreset) {
      saveToHistory()
      applyPreset(currentPreset)
    }
  }

  function addColor() {
    saveToHistory()
    const newId = String(Math.max(...colors.map((c) => Number.parseInt(c.id))) + 1)
    const newPosition = colors.length > 0 ? Math.min(100, Math.max(...colors.map((c) => c.position)) + 20) : 50
    setColors([...colors, { id: newId, color: "#ff6b6b", position: newPosition }])
  }

  function removeColor(id: string) {
    if (colors.length > 2) {
      saveToHistory()
      setColors(colors.filter((c) => c.id !== id))
    }
  }

  function updateColor(id: string, field: string, value: any) {
    setColors(colors.map((c) => (c.id === id ? { ...c, [field]: value } : c)))
  }

  function updateColorWithHistory(id: string, field: string, value: any) {
    saveToHistory()
    updateColor(id, field, value)
  }

  function handleDragEnd(result: any) {
    if (!result.destination) return

    saveToHistory()
    const items = Array.from(colors)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    const updatedItems = items.map((item, index) => ({
      ...item,
      position: (index / (items.length - 1)) * 100,
    }))

    setColors(updatedItems)
  }

  async function exportPNG(filename = `${presetName.replace(/\s+/g, "-").toLowerCase()}-gradient-avatar.png`) {
    if (!svgRef.current) return
    const svg = svgRef.current
    const serializer = new XMLSerializer()
    const svgStr = serializer.serializeToString(svg)
    const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" })
    const url = URL.createObjectURL(svgBlob)

    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = size * 2
      canvas.height = size * 2
      const ctx = canvas.getContext("2d")
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      ctx.beginPath()
      ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 2, 0, 2 * Math.PI)
      ctx.clip()
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      ctx.restore()
      const png = canvas.toDataURL("image/png")
      const a = document.createElement("a")
      a.href = png
      a.download = filename
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      toast.success("Image exported!")
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      toast.error("Export failed")
    }
    img.src = url
  }

  function randomizeGradient() {
    saveToHistory()
    // 1:10 ratio - 10/11 times = 2 colors, 1/11 times = 3+ colors
    const randomRatio = Math.floor(Math.random() * 11)
    const numColors = randomRatio === 0 ? Math.floor(Math.random() * 3) + 3 : 2
    const randomColors = []

    for (let i = 0; i < numColors; i++) {
      const randomColor =
        "#" +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0")
      randomColors.push({
        id: String(i + 1),
        color: randomColor,
        position: (i / (numColors - 1)) * 100,
      })
    }

    const randomFx = Math.floor(Math.random() * 101)
    const randomFy = Math.floor(Math.random() * 101)
    const randomBlur = Math.floor(Math.random() * 21)

    setColors(randomColors)
    setFocalX(randomFx)
    setFocalY(randomFy)
    setBlur(randomBlur)
    setPresetName("Random Gradient")
    setCurrentPreset(null)
  }

  useEffect(() => {
    const calculateSize = () => {
      if (typeof window !== "undefined") {
        const calculatedSize = Math.min(window.innerWidth * 0.4, window.innerHeight * 0.6, 400)
          setSize(calculatedSize)
      }
    }

    calculateSize()
    window.addEventListener("resize", calculateSize)
    return () => window.removeEventListener("resize", calculateSize)
  }, [])

  function LightSpotPicker({ x, y, onPositionChange }: { x: number; y: number; onPositionChange: (x: number, y: number) => void }) {
    const [isDragging, setIsDragging] = useState(false)
    const pickerRef = useRef<HTMLDivElement>(null)

    const updatePosition = useCallback(
      (e: any) => {
        if (!pickerRef.current) return

        const rect = pickerRef.current.getBoundingClientRect()
        const newX = ((e.clientX - rect.left) / rect.width) * 100
        const newY = ((e.clientY - rect.top) / rect.height) * 100

        onPositionChange(Math.round(newX), Math.round(newY))
      },
      [onPositionChange],
    )

    const handleMouseMove = useCallback(
      (e: any) => {
        e.preventDefault()
        e.stopPropagation()
        if (isDragging) {
          updatePosition(e)
        }
      },
      [isDragging, updatePosition],
    )

    const handleMouseUp = useCallback(() => {
      setIsDragging(false)
      saveToHistory()
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }, [handleMouseMove])

    const handleMouseDown = useCallback(
      (e: any) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(true)
        updatePosition(e)
        document.addEventListener("mousemove", handleMouseMove)
        document.addEventListener("mouseup", handleMouseUp)
      },
      [updatePosition, handleMouseMove, handleMouseUp],
    )

    const handleTouchStart = useCallback(
      (e: any) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(true)
        const touch = e.touches[0]
        const touchEvent = {
          clientX: touch.clientX,
          clientY: touch.clientY,
        }
        updatePosition(touchEvent)
        document.addEventListener("touchmove", handleTouchMove, { passive: false })
        document.addEventListener("touchend", handleTouchEnd)
      },
      [updatePosition],
    )

    const handleTouchMove = useCallback(
      (e: any) => {
        e.preventDefault()
        e.stopPropagation()
        if (isDragging) {
          const touch = e.touches[0]
          const touchEvent = {
            clientX: touch.clientX,
            clientY: touch.clientY,
          }
          updatePosition(touchEvent)
        }
      },
      [isDragging, updatePosition],
    )

    const handleTouchEnd = useCallback(() => {
      setIsDragging(false)
      saveToHistory()
      document.removeEventListener("touchmove", handleTouchMove)
      document.removeEventListener("touchend", handleTouchEnd)
    }, [handleTouchMove])

    useEffect(() => {
      return () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
        document.removeEventListener("touchmove", handleTouchMove)
        document.removeEventListener("touchend", handleTouchEnd)
      }
    }, [handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd])

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-gray-600">Light Spot Position</label>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={x}
                onChange={(e) => {
                  const value = e.target.value === "" ? 0 : Number.parseInt(e.target.value) || 0
                  onPositionChange(value, y)
                }}
                onBlur={() => saveToHistory()}
                className="w-14 h-8 sm:w-12 sm:h-6 text-xs text-center bg-white border border-gray-200 text-gray-900 rounded outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 touch-manipulation"
              />
              <span className="text-xs text-gray-500">%</span>
            </div>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={y}
                onChange={(e) => {
                  const value = e.target.value === "" ? 0 : Number.parseInt(e.target.value) || 0
                  onPositionChange(x, value)
                }}
                onBlur={() => saveToHistory()}
                className="w-14 h-8 sm:w-12 sm:h-6 text-xs text-center bg-white border border-gray-200 text-gray-900 rounded outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 touch-manipulation"
              />
              <span className="text-xs text-gray-500">%</span>
            </div>
          </div>
        </div>
        <div
          ref={pickerRef}
          className="relative w-full border rounded-lg cursor-crosshair select-none h-32 sm:h-40 border-neutral-200 bg-neutral-50"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          style={{ touchAction: "none" }}
        >
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <div className="absolute left-1/4 top-0 w-px h-full bg-gray-300"></div>
            <div className="absolute left-1/2 top-0 w-px h-full bg-gray-400"></div>
            <div className="absolute left-3/4 top-0 w-px h-full bg-gray-300"></div>
            <div className="absolute top-1/4 left-0 w-full h-px bg-gray-300"></div>
            <div className="absolute top-1/2 left-0 w-full h-px bg-gray-400"></div>
            <div className="absolute top-3/4 left-0 w-full h-px bg-gray-300"></div>
          </div>

          <div
            className={`absolute border-2 border-white rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 transition-all duration-75 bg-blue-500 h-4 w-4 pointer-events-none ${
              isDragging ? "scale-125 shadow-xl bg-blue-600" : "hover:scale-110 hover:shadow-md"
            }`}
            style={{
              left: `${Math.max(0, Math.min(100, x))}%`,
              top: `${Math.max(0, Math.min(100, y))}%`,
            }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden">
      <div className="w-full bg-white border-b border-gray-200 px-2 sm:px-4 py-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-sm sm:text-lg font-semibold text-gray-900 truncate">Gradient Avatar Generator</h1>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Mobile drawer toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
              className="h-8 w-8 p-0 border-gray-200 hover:bg-gray-50 bg-transparent sm:hidden"
            >
              <Icon icon="tabler:settings" className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={resetToCurrentPreset}
              disabled={!currentPreset}
              className="h-8 w-8 p-0 border-gray-200 hover:bg-gray-50 bg-transparent"
            >
              <Icon icon="tabler:refresh" className="w-3 h-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={undo}
              disabled={historyIndex <= 0}
              className="h-8 w-8 p-0 border-gray-200 hover:bg-gray-50 bg-transparent"
            >
              <Icon icon="tabler:arrow-back-up" className="w-3 h-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={redo}
              disabled={historyIndex >= history.length - 1}
              className="h-8 w-8 p-0 border-gray-200 hover:bg-gray-50"
            >
              <Icon icon="tabler:arrow-forward-up" className="w-3 h-3" />
            </Button>
            <Button
              variant="outline"
              onClick={randomizeGradient}
              size="sm"
              className="h-8 text-xs gap-1.5 border-gray-200 hover:bg-gray-50 bg-transparent hidden sm:flex"
            >
              <Icon icon="tabler:sparkles" className="w-3 h-3" />
              <span className="hidden md:inline">Surprise Me</span>
            </Button>
            <Button
              variant="outline"
              onClick={async () => {
                if (!svgRef.current) return
                const svg = svgRef.current
                const serializer = new XMLSerializer()
                const svgStr = serializer.serializeToString(svg)
                const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" })
                const url = URL.createObjectURL(svgBlob)

                const img = new Image()
                img.crossOrigin = "anonymous"
                img.onload = () => {
                  const canvas = document.createElement("canvas")
                  canvas.width = size * 2
                  canvas.height = size * 2
                  const ctx = canvas.getContext("2d")
                  if (!ctx) return
                  ctx.clearRect(0, 0, canvas.width, canvas.height)
                  ctx.save()
                  ctx.beginPath()
                  ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 2, 0, 2 * Math.PI)
                  ctx.clip()
                  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
                  ctx.restore()
                  canvas.toBlob((blob) => {
                    if (blob) {
                      navigator.clipboard.write([new ClipboardItem({ "image/png": blob })])
                      toast.success("Copied to clipboard!")
                    }
                  })
                  URL.revokeObjectURL(url)
                }
                img.onerror = () => {
                  URL.revokeObjectURL(url)
                  toast.error("Failed to copy image")
                }
                img.src = url
              }}
              size="sm"
              className="h-8 text-xs gap-1.5 border-gray-200 hover:bg-gray-50 bg-transparent hidden sm:flex"
            >
              <Icon icon="tabler:copy" className="w-3 h-3" />
              <span className="hidden md:inline">Copy as PNG</span>
            </Button>
            <Button
              onClick={() => exportPNG()}
              size="sm"
              className="h-8 text-xs gap-1.5 bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Icon icon="tabler:download" className="w-3 h-3" />
              <span className="hidden sm:inline">Export PNG</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        <div className="w-full sm:w-80 bg-gray-50 border-r border-gray-200 flex flex-col h-full overflow-hidden">
          <div className="flex-1 overflow-y-auto min-h-0">
            <div className="p-2 sm:p-3 space-y-1">
              <div className="bg-white rounded-lg border border-gray-200">
                <div
                  onClick={() => setColorsExpanded(!colorsExpanded)}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <span>Colors</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        addColor()
                      }}
                      className="h-6 w-6 p-0 hover:bg-gray-100"
                    >
                      <Icon icon="tabler:plus" className="w-3 h-3 text-gray-400" />
                    </Button>
                    {colorsExpanded ? (
                      <Icon icon="tabler:chevron-down" className="w-4 h-4" />
                    ) : (
                      <Icon icon="tabler:chevron-right" className="w-4 h-4" />
                    )}
                  </div>
                </div>

                {colorsExpanded && (
                  <div className="px-3 pb-3 border-t border-gray-100">
                    <DragDropContext onDragEnd={handleDragEnd}>
                      <Droppable droppableId="colors">
                        {(provided) => (
                          <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2 mt-2">
                            {colors.map((colorStop, index) => (
                              <Draggable key={colorStop.id} draggableId={colorStop.id} index={index}>
                                {(provided, snapshot) => (
                                  <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    className={`flex items-center gap-2 p-2 rounded-md transition-all ${
                                      snapshot.isDragging
                                        ? "bg-blue-50 shadow-md border border-blue-200"
                                        : "hover:bg-gray-50"
                                    }`}
                                  >
                                    <div {...provided.dragHandleProps} className="cursor-grab active:cursor-grabbing">
                                      <Icon icon="tabler:grip-vertical" className="w-3 h-3 text-gray-400" />
                                    </div>
                                    <input
                                      value={colorStop.color}
                                      onChange={(e) => updateColorWithHistory(colorStop.id, "color", e.target.value)}
                                      onBlur={() => saveToHistory()}
                                      type="color"
                                      className="w-10 h-8 sm:w-8 sm:h-6 rounded border border-gray-200 cursor-pointer touch-manipulation"
                                    />
                                    <div className="flex-1">
                                      <div className="text-xs font-medium text-gray-700">Color {index + 1}</div>
                                      <div className="text-xs text-gray-500 font-mono">
                                        {colorStop.color.toUpperCase()}
                                      </div>
                                    </div>
                                    {colors.length > 2 && (
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => removeColor(colorStop.id)}
                                        className="h-6 w-6 p-0 hover:bg-red-50 hover:text-red-600"
                                      >
                                        <Icon icon="tabler:x" className="w-3 h-3" />
                                      </Button>
                                    )}
                                  </div>
                                )}
                              </Draggable>
                            ))}
                            {provided.placeholder}
                          </div>
                        )}
                      </Droppable>
                    </DragDropContext>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-lg border border-gray-200">
                <div
                  onClick={() => setAdjustmentsExpanded(!adjustmentsExpanded)}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <span>Adjustments</span>
                  {adjustmentsExpanded ? (
                    <Icon icon="tabler:chevron-down" className="w-4 h-4" />
                  ) : (
                    <Icon icon="tabler:chevron-right" className="w-4 h-4" />
                  )}
                </div>

                {adjustmentsExpanded && (
                  <div className="px-3 pb-3 space-y-4 border-t border-gray-100 pt-3">
                    <LightSpotPicker
                      x={focalX}
                      y={focalY}
                      onPositionChange={(newX: number, newY: number) => {
                        setFocalX(newX)
                        setFocalY(newY)
                      }}
                    />

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-medium text-gray-600">Blur</label>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 relative">
                          <div className="h-8 border rounded-lg px-3 flex items-center bg-transparent border-transparent">
                            <div className="relative flex-1">
                              <div
                                className="absolute h-1.5 bg-blue-500 rounded-full"
                                style={{ width: `${Math.min(100, (blur / 24) * 100)}%` }}
                              />
                              <div className="h-1.5 bg-gray-300 rounded-full" />
                              <div
                                className="absolute w-6 h-6 sm:w-5 sm:h-5 bg-white border-2 border-blue-500 rounded-full shadow-lg transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-110 transition-transform top-1/2 touch-manipulation"
                                style={{ left: `${Math.min(100, (blur / 24) * 100)}%` }}
                                onMouseDown={(e) => {
                                  e.preventDefault()
                                  const slider = e.currentTarget.parentElement?.parentElement
                                  if (!slider) return
                                  const rect = slider.getBoundingClientRect()

                                  const handleMouseMove = (e: any) => {
                                    const x = Math.max(0, Math.min(1, (e.clientX - rect.left - 12) / (rect.width - 24)))
                                    setBlur(Math.round(x * 24))
                                  }

                                  const handleMouseUp = () => {
                                    saveToHistory()
                                    document.removeEventListener("mousemove", handleMouseMove)
                                    document.removeEventListener("mouseup", handleMouseUp)
                                  }

                                  document.addEventListener("mousemove", handleMouseMove)
                                  document.addEventListener("mouseup", handleMouseUp)
                                }}
                                onTouchStart={(e) => {
                                  e.preventDefault()
                                  const slider = e.currentTarget.parentElement?.parentElement
                                  if (!slider) return
                                  const rect = slider.getBoundingClientRect()

                                  const handleTouchMove = (e: any) => {
                                    e.preventDefault()
                                    const touch = e.touches[0]
                                    const x = Math.max(0, Math.min(1, (touch.clientX - rect.left - 12) / (rect.width - 24)))
                                    setBlur(Math.round(x * 24))
                                  }

                                  const handleTouchEnd = () => {
                                    saveToHistory()
                                    document.removeEventListener("touchmove", handleTouchMove)
                                    document.removeEventListener("touchend", handleTouchEnd)
                                  }

                                  document.addEventListener("touchmove", handleTouchMove)
                                  document.addEventListener("touchend", handleTouchEnd)
                                }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            value={blur}
                            onChange={(e) => {
                              const value = e.target.value === "" ? 0 : Number.parseInt(e.target.value) || 0
                              setBlur(Math.max(0, value))
                            }}
                            onBlur={() => saveToHistory()}
                            className="w-14 h-8 sm:w-12 sm:h-8 text-xs text-center bg-white border border-gray-200 text-gray-900 rounded outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 touch-manipulation"
                          />
                          <span className="text-xs text-gray-500">px</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-lg border border-gray-200 overflow-visible h-fit">
                <div
                  onClick={() => setPresetsExpanded(!presetsExpanded)}
                  className="w-full px-3 py-2.5 flex items-center justify-between text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <span>Presets</span>
                  {presetsExpanded ? (
                    <Icon icon="tabler:chevron-down" className="w-4 h-4" />
                  ) : (
                    <Icon icon="tabler:chevron-right" className="w-4 h-4" />
                  )}
                </div>

                {presetsExpanded && (
                  <div className="px-3 pb-3 border-t border-gray-100 h-fit">
                    <div className="space-y-1 mt-2 h-fit">
                      {presets.map((p) => (
                        <button
                          key={p.name}
                          onClick={() => applyPreset(p)}
                          className={`w-full flex items-center gap-2 p-3 sm:p-2 rounded-md text-left transition-colors touch-manipulation ${
                            presetName === p.name
                              ? "bg-blue-50 border border-blue-200 text-blue-900"
                              : "hover:bg-gray-50 border border-transparent"
                          }`}
                        >
                          <div
                            className="w-5 h-5 rounded-full border border-gray-200 flex-shrink-0"
                            style={{
                              background: `radial-gradient(circle at ${p.fx}% ${p.fy}%, ${p.colors.map((c) => `${c.color} ${c.position}%`).join(", ")})`,
                            }}
                          />
                          <span className="text-xs font-medium text-gray-700">{p.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 min-h-0 p-4">
          <div className="flex flex-col items-center space-y-4 w-full max-w-md">
            <div style={{ width: size, height: size }} className="rounded-full bg-transparent">
              <svg
                ref={svgRef}
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <radialGradient id="g" cx="50%" cy="50%" fx={`${focalX}%`} fy={`${focalY}%`} r="70%">
                    {colors.map((colorStop, index) => (
                      <stop
                        key={colorStop.id}
                        offset={`${(index / (colors.length - 1)) * 100}%`}
                        stopColor={colorStop.color}
                        stopOpacity="1"
                      />
                    ))}
                  </radialGradient>
                  <clipPath id="circleClip">
                    <circle cx={size / 2} cy={size / 2} r={size / 2} />
                  </clipPath>
                  <filter id="blur">
                    <feGaussianBlur stdDeviation={Math.max(0, blur || 0) / 2} />
                  </filter>
                </defs>
                <rect width="100%" height="100%" fill="white" fillOpacity="0" />
                <g clipPath="url(#circleClip)" filter={blur > 0 ? "url(#blur)" : undefined}>
                  <circle className="shadow-none" cx={size / 2} cy={size / 2} r={size / 2} fill="url(#g)" />
                  <circle cx={size / 2} cy={size / 2} r={size / 2} fill="none" stroke="rgba(0,0,0,0.03)" />
                </g>
              </svg>
        </div>

            {/* Mobile action buttons */}
            <div className="flex flex-col sm:hidden gap-2 w-full">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={randomizeGradient}
                  size="sm"
                  className="flex-1 text-xs gap-1.5 border-gray-200 hover:bg-gray-50 bg-transparent"
                >
                  <Icon icon="tabler:sparkles" className="w-3 h-3" />
                  Surprise Me
                </Button>
                <Button
                  variant="outline"
                  onClick={async () => {
                    if (!svgRef.current) return
                    const svg = svgRef.current
                    const serializer = new XMLSerializer()
                    const svgStr = serializer.serializeToString(svg)
                    const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" })
                    const url = URL.createObjectURL(svgBlob)

                    const img = new Image()
                    img.crossOrigin = "anonymous"
                    img.onload = () => {
                      const canvas = document.createElement("canvas")
                      canvas.width = size * 2
                      canvas.height = size * 2
                      const ctx = canvas.getContext("2d")
                      if (!ctx) return
                      ctx.clearRect(0, 0, canvas.width, canvas.height)
                      ctx.save()
                      ctx.beginPath()
                      ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 2, 0, 2 * Math.PI)
                      ctx.clip()
                      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
                      ctx.restore()
                      canvas.toBlob((blob) => {
                        if (blob) {
                          navigator.clipboard.write([new ClipboardItem({ "image/png": blob })])
                          toast.success("Copied to clipboard!")
                        }
                      })
                      URL.revokeObjectURL(url)
                    }
                    img.onerror = () => {
                      URL.revokeObjectURL(url)
                      toast.error("Failed to copy image")
                    }
                    img.src = url
                  }}
                  size="sm"
                  className="flex-1 text-xs gap-1.5 border-gray-200 hover:bg-gray-50 bg-transparent"
                >
                  <Icon icon="tabler:copy" className="w-3 h-3" />
                  Copy
                </Button>
              </div>
              <Button
                onClick={() => exportPNG()}
                size="sm"
                className="w-full text-xs gap-1.5 bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Icon icon="tabler:download" className="w-3 h-3" />
                Export PNG
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
