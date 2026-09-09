import type { RoleAnimation as RoleAnimationType } from "@/types/portfolio";
import CodeAnimation from "./animations/CodeAnimation";
import GraphicsAnimation from "./animations/GraphicsAnimation";
import PaintAnimation from "./animations/PaintAnimation";
import PancakeAnimation from "./animations/PancakeAnimation";
import MobileAnimation from "./animations/MobileAnimation";

interface RoleAnimationProps {
    type: RoleAnimationType;
    active: boolean;
    color: string;
}

export default function RoleAnimation({ type, active, color }: RoleAnimationProps) {
    switch (type) {
        case 'pancakes':
            return (
                <PancakeAnimation active={active} color={color} />
            );
        case 'code':
            return (
                <CodeAnimation active={active} color={color} />
            );
        case 'mobile':
            return (
                <MobileAnimation active={active} color={color} />
            );
        case 'paint':
            return (
                <PaintAnimation active={active} color={color} />
            );
        case 'graphics':
            return (
                <GraphicsAnimation active={active} color={color} />
            );
        default:
            return null;
    }
}