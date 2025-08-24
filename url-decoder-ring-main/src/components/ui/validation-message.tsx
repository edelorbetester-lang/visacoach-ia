import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react";

interface ValidationMessageProps {
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  className?: string;
}

const ValidationMessage = ({ type, message, className = "" }: ValidationMessageProps) => {
  const configs = {
    success: {
      icon: CheckCircle,
      className: "border-success/20 bg-success/10 text-success"
    },
    warning: {
      icon: AlertTriangle,
      className: "border-warning/20 bg-warning/10 text-warning"
    },
    error: {
      icon: XCircle,
      className: "border-destructive/20 bg-destructive/10 text-destructive"
    },
    info: {
      icon: Info,
      className: "border-primary/20 bg-primary/10 text-primary"
    }
  };

  const config = configs[type];
  const IconComponent = config.icon;

  return (
    <Alert className={`${config.className} ${className}`}>
      <IconComponent className="h-4 w-4" />
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
};

export default ValidationMessage;