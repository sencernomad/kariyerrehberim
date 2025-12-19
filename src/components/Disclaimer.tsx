import { Info } from "lucide-react";

const Disclaimer = () => {
  return (
    <div className="flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground bg-muted/30 rounded-lg border border-muted">
      <Info className="h-3 w-3 flex-shrink-0" />
      <span>
        AI yanıtları hatalı olabilir. Önemli kararlar için uzman danışmanlığı alın.
      </span>
    </div>
  );
};

export default Disclaimer;