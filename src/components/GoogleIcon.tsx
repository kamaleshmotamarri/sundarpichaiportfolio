import { FcGoogle } from "react-icons/fc";

type GoogleIconProps = {
  className?: string;
};

export function GoogleIcon({ className = "h-8 w-8" }: GoogleIconProps) {
  return <FcGoogle className={className} aria-label="Google" role="img" />;
}
