import { motion } from "framer-motion";

export default function PrimaryButton({
    children,
    icon: Icon,
    onClick,
    className = "",
    ...props
}: {
    children: React.ReactNode;
    icon?: any;
    onClick?: () => void;
    className?: string;
    [key: string]: any;
}) {
    return (
        <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClick}
            className={
                "flex items-center bot-primary-btn  transition-all duration-200 " +
                className
            }
            {...props}
        >
            {Icon && <Icon />}
            {children}
        </motion.button>
    );
}
