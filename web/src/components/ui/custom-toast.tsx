import { InfoIcon } from "@phosphor-icons/react";
import type { Toast } from "react-hot-toast";

type Props = {
  t: Toast;
  title: string;
  message: string;
};

export function CustomToast({ t, title, message }: Props) {
  return (
    <div
      className={`
        bg-blue-base/10 border border-blue-base/20 rounded-md shadow-md p-4 
        text-sm w-[300px] flex items-start gap-3
        ${t.visible ? "animate-enter" : "animate-leave"}
      `}
    >
      <div className="mt-0.5">
        <InfoIcon size={20} className="text-blue-base" weight="fill" />
      </div>

      <div className="flex-1">
        <p className="font-semibold text-blue-base">{title}</p>
        <p className="text-gray-600 text-xs mt-0.5">{message}</p>
      </div>
    </div>
  );
}
