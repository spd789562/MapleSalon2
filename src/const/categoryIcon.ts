import type { EquipCategorySelections } from '@/store/equipDrawer';

import type { Icon } from 'lucide-solid';
import { AllCategory } from '@/const/equipments';
import { IconType, type SvgIcon } from '@/const/icon';

import LayoutGridIcon from 'lucide-solid/icons/layout-grid';
import ShieldIcon from 'lucide-solid/icons/shield';
import SwordIcon from 'lucide-solid/icons/sword';
import SwordsIcon from 'lucide-solid/icons/swords';
import GlassesIcon from 'lucide-solid/icons/glasses';
import SmileIcon from 'lucide-solid/icons/smile';
import SmilePlusIcon from 'lucide-solid/icons/smile-plus';
import IdCardIcon from 'lucide-solid/icons/id-card';
import MessageSquareMore from 'lucide-solid/icons/message-square-more';
import DollarSignIcon from 'lucide-solid/icons/circle-dollar-sign';
import AwardIcon from 'lucide-solid/icons/award';
import GitCommitHorizontal from 'lucide-solid/icons/git-commit-horizontal';
import NotepadTextIcon from 'lucide-solid/icons/notepad-text';
import CoatLineIcon from '@mingcute/svg/core-regular/coat.svg';
import HatLineIcon from '@mingcute/svg/core-regular/hat.svg';
import EarLineIcon from '@mingcute/svg/core-regular/ear.svg';
import tShirt2LineIcon from '@mingcute/svg/core-regular/t-shirt-2.svg';
import TrouserLineIcon from '@mingcute/svg/core-regular/trouser.svg';
import ShoeLineIcon from '@mingcute/svg/core-regular/shoe.svg';
import GloveLineIcon from '@mingcute/svg/core-regular/glove.svg';
import ySkewLineIcon from '@mingcute/svg/core-regular/y-skew.svg';
import FaceLineIcon from '@mingcute/svg/core-regular/face.svg';
import HairLineIcon from '@mingcute/svg/core-regular/hair-2.svg';
import StopCircleLineIcon from '@mingcute/svg/core-regular/stop-circle.svg';
import LoadingIcon from '@mingcute/svg/core-regular/loading-4.svg';

export interface DynamicIcon {
  type: IconType;
  icon: typeof Icon | SvgIcon;
}

export const CategoryIconMap: Partial<
  Record<EquipCategorySelections, DynamicIcon>
> = {
  Weapon: { type: IconType.Lucide, icon: SwordIcon },
  CashWeapon: { type: IconType.Lucide, icon: SwordsIcon },
  Cap: { type: IconType.Svg, icon: HatLineIcon },
  Overall: { type: IconType.Svg, icon: CoatLineIcon },
  Coat: { type: IconType.Svg, icon: tShirt2LineIcon },
  Pants: { type: IconType.Svg, icon: TrouserLineIcon },
  Cape: { type: IconType.Svg, icon: ySkewLineIcon },
  Glove: { type: IconType.Svg, icon: GloveLineIcon },
  Shoes: { type: IconType.Svg, icon: ShoeLineIcon },
  'Eye Decoration': { type: IconType.Lucide, icon: GlassesIcon },
  'Face Accessory': { type: IconType.Lucide, icon: SmilePlusIcon },
  Earrings: { type: IconType.Svg, icon: EarLineIcon },
  Shield: { type: IconType.Lucide, icon: ShieldIcon },
  Skin: { type: IconType.Svg, icon: FaceLineIcon },
  Hair: { type: IconType.Svg, icon: HairLineIcon },
  Face: { type: IconType.Svg, icon: SmileIcon },
  NameTag: { type: IconType.Lucide, icon: IdCardIcon },
  ChatBalloon: { type: IconType.Lucide, icon: MessageSquareMore },
  Effect: { type: IconType.Svg, icon: DollarSignIcon },
  RingEffect: { type: IconType.Svg, icon: StopCircleLineIcon },
  NecklaceEffect: { type: IconType.Svg, icon: LoadingIcon },
  BeltEffect: { type: IconType.Svg, icon: GitCommitHorizontal },
  Medal: { type: IconType.Lucide, icon: AwardIcon },
  NickTag: { type: IconType.Lucide, icon: NotepadTextIcon },
  [AllCategory]: { type: IconType.Lucide, icon: LayoutGridIcon },
};
