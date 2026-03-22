import { IconName } from './icon.types';
import { radioIcon } from './icons/radio';
import { checkIcon } from './icons/check';
import { radioSelectedIcon } from './icons/radio-selected';
import { squareIcon } from './icons/square';
import { successIcon } from './icons/success';

export const ICONS: Record<IconName, string> = {
  radio: radioIcon,
  check: checkIcon,
  radioSelected: radioSelectedIcon,
  square: squareIcon,
  success: successIcon,
};
