import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

const ErrorFallback = ({ error, resetErrorBoundary }: ErrorFallbackProps) => (
  <div className="min-h-screen bg-gradient-to-br from-destructive/10 via-background to-warning/10 flex items-center justify-center p-4">
    <Card className="max-w-lg w-full">
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8 text-destructive" />
        </div>
        <CardTitle className="text-destructive">¡Ups! Algo salió mal</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <p className="text-muted-foreground">
          Ha ocurrido un error inesperado. Nuestro equipo ha sido notificado automáticamente.
        </p>
        
        {process.env.NODE_ENV === 'development' && (
          <details className="text-left bg-muted p-4 rounded text-sm">
            <summary className="cursor-pointer font-medium text-foreground mb-2">
              Detalles técnicos
            </summary>
            <pre className="whitespace-pre-wrap text-xs text-destructive">
              {error.message}
              {error.stack}
            </pre>
          </details>
        )}
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            onClick={resetErrorBoundary}
            className="flex-1"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Intentar de nuevo
          </Button>
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/'}
            className="flex-1"
          >
            <Home className="w-4 h-4 mr-2" />
            Ir al inicio
          </Button>
        </div>
      </CardContent>
    </Card>
  </div>
);

export default ErrorFallback;