import type { ObjectRendererProps } from '@/types'
import {
  ConveyorModel,
  CraneModel,
  MachineModel,
  PalletModel,
} from './FactoryObjects'

export function FactoryObjectRenderer({ data }: ObjectRendererProps) {
  switch (data.kind) {
    case 'crane':
      return <CraneModel material={data.material} motion={data.motion} />
    case 'conveyor':
      return <ConveyorModel material={data.material} motion={data.motion} />
    case 'machine':
      return <MachineModel material={data.material} />
    case 'pallet':
      return <PalletModel material={data.material} />
    default:
      return null
  }
}
