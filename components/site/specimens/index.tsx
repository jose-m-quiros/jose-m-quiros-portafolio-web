import type { SpecimenCopy, SpecimenId } from '@/lib/types';
import MotionSpecimen from './MotionSpecimen';
import PatchPanelSpecimen from './PatchPanelSpecimen';
import StatesSpecimen from './StatesSpecimen';
import TokensSpecimen from './TokensSpecimen';

type Props = { id: SpecimenId; copy: SpecimenCopy; interactive?: boolean };

/** Sin `interactive` dibuja la miniatura; con él, la versión que se puede probar. */
export default function Specimen({ id, copy, interactive }: Props) {
  switch (id) {
    case 'tokens':
      return <TokensSpecimen copy={copy.tokens} interactive={interactive} />;
    case 'motion':
      return <MotionSpecimen copy={copy.motion} interactive={interactive} />;
    case 'patch':
      return <PatchPanelSpecimen copy={copy.patch} interactive={interactive} />;
    case 'states':
      return <StatesSpecimen copy={copy.states} interactive={interactive} />;
  }
}
