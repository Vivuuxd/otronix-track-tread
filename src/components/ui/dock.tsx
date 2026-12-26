import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
  type SpringOptions,
} from "framer-motion";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

const DEFAULT_MAGNIFICATION = 72;
const DEFAULT_DISTANCE = 140;
const DEFAULT_PANEL_HEIGHT = 64;
const BASE_SIZE = 40;

type DockContextType = {
  mouseX: MotionValue<number>;
  spring: SpringOptions;
  magnification: number;
  distance: number;
};

type DockItemContextType = {
  width: MotionValue<number>;
  isHovered: MotionValue<number>;
};

const DockContext = createContext<DockContextType | undefined>(undefined);
const DockItemContext = createContext<DockItemContextType | undefined>(undefined);

function useDock() {
  const context = useContext(DockContext);
  if (!context) throw new Error("useDock must be used within a Dock");
  return context;
}

function useDockItem() {
  const context = useContext(DockItemContext);
  if (!context) throw new Error("DockLabel and DockIcon must be used within a DockItem");
  return context;
}

type DockProps = {
  children: ReactNode;
  className?: string;
  spring?: SpringOptions;
  magnification?: number;
  distance?: number;
  panelHeight?: number;
};

function Dock({
  children,
  className,
  spring = { mass: 0.1, stiffness: 150, damping: 12 },
  magnification = DEFAULT_MAGNIFICATION,
  distance = DEFAULT_DISTANCE,
  panelHeight = DEFAULT_PANEL_HEIGHT,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const value = useMemo(
    () => ({ mouseX, spring, magnification, distance }),
    [mouseX, spring, magnification, distance],
  );

  return (
    <div className="mx-2 flex max-w-full items-end">
      <div
        onMouseMove={(event) => mouseX.set(event.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn("mx-auto flex w-fit items-end gap-4 rounded-2xl px-4", className)}
        style={{ height: panelHeight }}
      >
        <DockContext.Provider value={value}>{children}</DockContext.Provider>
      </div>
    </div>
  );
}

type DockItemProps = {
  children: ReactNode;
  className?: string;
  /** Shows the label without a mouse hover, e.g. while its link is focused or tapped. */
  labelVisible?: boolean;
};

function DockItem({ children, className, labelVisible = false }: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const { distance, magnification, mouseX, spring } = useDock();
  const isHovered = useMotionValue(0);

  useEffect(() => {
    isHovered.set(labelVisible || hovering.current ? 1 : 0);
  }, [labelVisible, isHovered]);

  const mouseDistance = useTransform(mouseX, (value) => {
    const rect = ref.current?.getBoundingClientRect();
    return value - (rect?.x ?? 0) - (rect?.width ?? 0) / 2;
  });
  const widthTransform = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [BASE_SIZE, magnification, BASE_SIZE],
  );
  const width = useSpring(widthTransform, spring);
  const itemValue = useMemo(() => ({ width, isHovered }), [width, isHovered]);

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      onHoverStart={() => {
        hovering.current = true;
        isHovered.set(1);
      }}
      onHoverEnd={() => {
        hovering.current = false;
        isHovered.set(labelVisible ? 1 : 0);
      }}
      className={cn("relative inline-flex items-center justify-center", className)}
    >
      <DockItemContext.Provider value={itemValue}>{children}</DockItemContext.Provider>
    </motion.div>
  );
}

type DockLabelProps = { children: ReactNode; className?: string };

function DockLabel({ children, className }: DockLabelProps) {
  const { isHovered } = useDockItem();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(isHovered.get() === 1);
    return isHovered.on("change", (latest) => setIsVisible(latest === 1));
  }, [isHovered]);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? -10 : 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "pointer-events-none absolute -top-6 left-1/2 w-fit whitespace-pre rounded-md border border-border bg-card px-2 py-0.5 text-xs font-medium text-foreground",
        className,
      )}
      role="tooltip"
      aria-hidden={!isVisible}
      style={{ x: "-50%" }}
    >
      {children}
    </motion.div>
  );
}

type DockIconProps = { children: ReactNode; className?: string };

function DockIcon({ children, className }: DockIconProps) {
  const { width } = useDockItem();
  const iconWidth = useTransform(width, (value) => value / 2);

  return (
    <motion.div
      style={{ width: iconWidth }}
      className={cn("flex items-center justify-center", className)}
    >
      {children}
    </motion.div>
  );
}

export { Dock, DockIcon, DockItem, DockLabel };
