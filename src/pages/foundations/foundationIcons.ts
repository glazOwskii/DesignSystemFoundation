import { Box, Grid3x3, Layers, LayoutGrid, Palette, Ruler, Spline, SquareRoundCorner, Type } from 'lucide-react'
import type { FoundationKind } from '../../data/foundations'

export const foundationIcon: Record<FoundationKind, typeof Box> = {
  color: Palette,
  typography: Type,
  spacing: Ruler,
  layout: LayoutGrid,
  shape: SquareRoundCorner,
  elevation: Layers,
  icon: Grid3x3,
  motion: Spline,
}
