"use client"

import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Download, RotateCcw, Sparkles, Plus, X, GripVertical, ChevronDown, ChevronRight } from "lucide-react"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd"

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
  const [size, setSize] = useState(400)
  const [colorsExpanded, setColorsExpanded] = useState(true)
  const [adjustmentsExpanded, setAdjustmentsExpanded] = useState(true)
  const [presetsExpanded, setPresetsExpanded] = useState(true)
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
      name: "Monochrome",
      colors: [
        { id: "1", color: "#ffffff", position: 0 },
        { id: "2", color: "#e6e9ef", position: 50 },
        { id: "3", color: "#2c3e50", position: 100 },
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
      name: "Neon Glow",
      colors: [
        { id: "1", color: "#ff006e", position: 0 },
        { id: "2", color: "#8338ec", position: 50 },
        { id: "3", color: "#3a86ff", position: 100 },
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
      name: "Electric Blue",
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
  ]

  function applyPreset(p) {
    setColors(p.colors.map((c, i) => ({ ...c, id: String(i + 1) })))
    setFocalX(p.fx)
    setFocalY(p.fy)
    setPresetName(p.name)
  }

  function addColor() {
    const newId = String(Math.max(...colors.map((c) => Number.parseInt(c.id))) + 1)
    const newPosition = colors.length > 0 ? Math.min(100, Math.max(...colors.map((c) => c.position)) + 20) : 50
    setColors([...colors, { id: newId, color: "#ff6b6b", position: newPosition }])
  }

  function removeColor(id) {
    if (colors.length > 2) {
      setColors(colors.filter((c) => c.id !== id))
    }
  }

  function updateColor(id, field, value) {
    setColors(colors.map((c) => (c.id === id ? { ...c, [field]: value } : c)))
  }

  function handleDragEnd(result) {
    if (!result.destination) return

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
    }
    img.onerror = () => URL.revokeObjectURL(url)
    img.src = url
  }

  function randomizeGradient() {
    // Generate 2-5 random colors
    const numColors = Math.floor(Math.random() * 4) + 2 // 2-5 colors
    const randomColors = []

    for (let i = 0; i < numColors; i++) {
      // Generate random hex color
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

    // Generate random focal points
    const randomFx = Math.floor(Math.random() * 101) // 0-100
    const randomFy = Math.floor(Math.random() * 101) // 0-100

    // Generate random blur (0-20px)
    const randomBlur = Math.floor(Math.random() * 21)

    setColors(randomColors)
    setFocalX(randomFx)
    setFocalY(randomFy)
    setBlur(randomBlur)
    setPresetName("Random Gradient")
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

  return (
    <div className="h-screen w-full flex">
      {/* Left Panel - Controls */}
      <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col h-full">
        <div className="p-4 border-b border-gray-200 bg-white">
          <h1 className="text-lg font-semibold text-gray-900">Gradient Generator</h1>
          <p className="text-xs text-gray-500 mt-1">Create professional gradient avatars</p>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-3 space-y-1">
            {/* Colors Section */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <button
                onClick={() => setColorsExpanded(!colorsExpanded)}
                className="w-full px-3 py-2.5 flex items-center justify-between text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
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
                    <Plus className="w-3 h-3" />
                  </Button>
                  {colorsExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </div>
              </button>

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
                                    <GripVertical className="w-3 h-3 text-gray-400" />
                                  </div>
                                  <input
                                    value={colorStop.color}
                                    onChange={(e) => updateColor(colorStop.id, "color", e.target.value)}
                                    type="color"
                                    className="w-8 h-6 rounded border border-gray-200 cursor-pointer"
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
                                      <X className="w-3 h-3" />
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

            {/* Adjustments Section */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <button
                onClick={() => setAdjustmentsExpanded(!adjustmentsExpanded)}
                className="w-full px-3 py-2.5 flex items-center justify-between text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <span>Adjustments</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      applyPreset(presets[0])
                    }}
                    className="h-6 w-6 p-0 hover:bg-gray-100"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </Button>
                  {adjustmentsExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </div>
              </button>

              {adjustmentsExpanded && (
                <div className="px-3 pb-3 space-y-4 border-t border-gray-100 pt-3">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-medium text-gray-600">Light Spot X</label>
                      <span className="text-xs text-gray-500 font-mono">{focalX}%</span>
                    </div>
                    <Slider
                      value={[focalX]}
                      onValueChange={(value) => setFocalX(value[0])}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-medium text-gray-600">Light Spot Y</label>
                      <span className="text-xs text-gray-500 font-mono">{focalY}%</span>
                    </div>
                    <Slider
                      value={[focalY]}
                      onValueChange={(value) => setFocalY(value[0])}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-medium text-gray-600">Blur</label>
                      <span className="text-xs text-gray-500 font-mono">{blur}px</span>
                    </div>
                    <Slider
                      value={[blur]}
                      onValueChange={(value) => setBlur(value[0])}
                      min={0}
                      max={24}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Presets Section */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <button
                onClick={() => setPresetsExpanded(!presetsExpanded)}
                className="w-full px-3 py-2.5 flex items-center justify-between text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <span>Presets</span>
                {presetsExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>

              {presetsExpanded && (
                <div className="px-3 pb-3 border-t border-gray-100">
                  <div className="space-y-1 mt-2 max-h-64 overflow-y-auto">
                    {presets.map((p) => (
                      <button
                        key={p.name}
                        onClick={() => applyPreset(p)}
                        className={`w-full flex items-center gap-2 p-2 rounded-md text-left transition-colors ${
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

            {/* Export Actions */}
            <div className="pt-2 space-y-2">
              <Button onClick={() => exportPNG()} className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white">
                <Download className="w-4 h-4" />
                Export PNG
              </Button>
              <Button
                variant="outline"
                onClick={randomizeGradient}
                className="w-full gap-2 border-gray-200 hover:bg-gray-50 bg-transparent"
              >
                <Sparkles className="w-4 h-4" />
                Surprise Me
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Full Viewport Preview */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 h-full">
        <div className="flex flex-col items-center space-y-4">
          <div style={{ width: size, height: size }} className="rounded-full overflow-hidden bg-transparent">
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
                  <feGaussianBlur stdDeviation={blur / 2} />
                </filter>
              </defs>
              <rect width="100%" height="100%" fill="white" fillOpacity="0" />
              <g clipPath="url(#circleClip)" filter={blur > 0 ? "url(#blur)" : undefined}>
                <circle className="shadow-none" cx={size / 2} cy={size / 2} r={size / 2} fill="url(#g)" />
                <circle cx={size / 2} cy={size / 2} r={size / 2} fill="none" stroke="rgba(0,0,0,0.03)" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
