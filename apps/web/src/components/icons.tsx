import {
  Add01Icon,
  AlertCircleIcon,
  ArrowDown01Icon,
  ArrowDown02Icon,
  ArrowLeft01Icon,
  ArrowLeft02Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  ArrowTurnBackwardIcon,
  ArrowUpRight01Icon,
  BubbleChatIcon,
  Calendar03Icon,
  Cancel01Icon,
  Copy01Icon,
  Delete02Icon,
  FavouriteIcon,
  FilterHorizontalIcon,
  Globe02Icon,
  ImageAdd02Icon,
  Loading03Icon,
  Location01Icon,
  Logout01Icon,
  MinusSignIcon,
  MoreHorizontalIcon,
  PencilEdit02Icon,
  RefreshIcon,
  Search01Icon,
  Sent02Icon,
  Settings01Icon,
  Share08Icon,
  Shield01Icon,
  SquareLock02Icon,
  Tick02Icon,
  UserGroupIcon,
  UserIcon,
  ViewIcon,
  ViewOffIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";

export type IconProps = {
  size?: number;
  className?: string;
  solid?: boolean;
  strokeWidth?: number;
};
/** Hugeicons, the set the mobile app uses. Always decorative: the name sits
 * beside the icon or on its button. */
const icon = (shape: IconSvgElement) =>
  function Icon({
    size = 22,
    className = "",
    solid,
    strokeWidth = 1.6,
  }: IconProps) {
    return (
      <HugeiconsIcon
        icon={shape}
        size={size}
        strokeWidth={strokeWidth}
        aria-hidden="true"
        className={`shrink-0 ${solid ? "[&_path]:fill-current" : ""} ${className}`}
      />
    );
  };
export const Alert = icon(AlertCircleIcon);
export const Back = icon(ArrowLeft02Icon);
export const CalendarDays = icon(Calendar03Icon);
export const Chat = icon(BubbleChatIcon);
export const Check = icon(Tick02Icon);
export const ChevronDown = icon(ArrowDown01Icon);
export const ChevronLeft = icon(ArrowLeft01Icon);
export const ChevronRight = icon(ArrowRight01Icon);
export const Close = icon(Cancel01Icon);
export const Copy = icon(Copy01Icon);
export const Down = icon(ArrowDown02Icon);
export const Edit = icon(PencilEdit02Icon);
export const External = icon(ArrowUpRight01Icon);
export const Eye = icon(ViewIcon);
export const EyeOff = icon(ViewOffIcon);
export const Filter = icon(FilterHorizontalIcon);
export const Globe = icon(Globe02Icon);
export const Heart = icon(FavouriteIcon);
export const ImagePlus = icon(ImageAdd02Icon);
export const Loader = icon(Loading03Icon);
export const Lock = icon(SquareLock02Icon);
export const LogOut = icon(Logout01Icon);
export const MapPin = icon(Location01Icon);
export const Minus = icon(MinusSignIcon);
export const More = icon(MoreHorizontalIcon);
export const Next = icon(ArrowRight02Icon);
export const Plus = icon(Add01Icon);
export const Refresh = icon(RefreshIcon);
export const Search = icon(Search01Icon);
export const Send = icon(Sent02Icon);
export const Settings = icon(Settings01Icon);
export const Share = icon(Share08Icon);
export const Shield = icon(Shield01Icon);
export const Trash = icon(Delete02Icon);
export const Undo = icon(ArrowTurnBackwardIcon);
export const User = icon(UserIcon);
export const Users = icon(UserGroupIcon);
