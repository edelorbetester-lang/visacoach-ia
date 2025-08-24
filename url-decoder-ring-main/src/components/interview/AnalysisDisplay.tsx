import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, AlertTriangle, BarChart3, TrendingUp, Target } from 'lucide-react';
import { AnalysisResult } from '@/services/AIInterviewService';

interface AnalysisDisplayProps {
  analysis: AnalysisResult | null;
  isLoading?: boolean;
}

export const AnalysisDisplay = ({ analysis, isLoading = false }: AnalysisDisplayProps) => {
  if (isLoading) {
    return (
      <Card className="gradient-card border-0 shadow-lg animate-pulse">
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-gray-400" />
            Analizando su respuesta...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) return null;

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600 bg-green-50';
    if (confidence >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excelente';
    if (score >= 60) return 'Bueno';
    if (score >= 40) return 'Regular';
    return 'Necesita mejorar';
  };

  return (
    <Card className="gradient-card border-0 shadow-lg animate-fade-in-up">
      <CardHeader>
        <CardTitle className="flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-primary" />
          Análisis Inteligente de su Respuesta
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Métricas principales */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className={`text-center p-4 rounded-lg ${getConfidenceColor(analysis.confidence)}`}>
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Confianza</span>
            </div>
            <div className="text-3xl font-bold mb-1">
              {analysis.confidence}%
            </div>
            <div className="text-sm opacity-75">
              {getScoreLabel(analysis.confidence)}
            </div>
          </div>
          
          <div className="text-center p-4 bg-blue-50 text-blue-600 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Target className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Relevancia</span>
            </div>
            <div className="text-3xl font-bold mb-1">
              {analysis.relevanceScore}%
            </div>
            <div className="text-sm opacity-75">
              {getScoreLabel(analysis.relevanceScore)}
            </div>
          </div>
        </div>

        {/* Feedback principal */}
        {analysis.feedback && (
          <Alert className="border-blue-200 bg-blue-50">
            <CheckCircle className="h-4 w-4 text-blue-600" />
            <AlertDescription>
              <strong>Retroalimentación IA:</strong> {analysis.feedback}
            </AlertDescription>
          </Alert>
        )}

        {/* Factores de riesgo */}
        {analysis.riskFactors && analysis.riskFactors.length > 0 && (
          <Alert className="border-red-200 bg-red-50">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription>
              <strong>⚠️ Factores de Riesgo Detectados:</strong>
              <ul className="mt-2 space-y-1">
                {analysis.riskFactors.map((risk, index) => (
                  <li key={index} className="flex items-start text-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-2 mt-2 flex-shrink-0" />
                    {risk}
                  </li>
                ))}
              </ul>
              <div className="mt-2 text-xs opacity-75">
                💡 Reformule su respuesta evitando estos términos problemáticos
              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* Áreas de mejora */}
        {analysis.improvementAreas && analysis.improvementAreas.length > 0 && (
          <div className="bg-orange-50 rounded-lg p-4">
            <h4 className="font-semibold mb-3 flex items-center text-orange-800">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Áreas de Mejora Sugeridas:
            </h4>
            <ul className="space-y-2">
              {analysis.improvementAreas.map((area, index) => (
                <li key={index} className="flex items-start text-sm text-orange-700">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mr-2 mt-2 flex-shrink-0" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Próximas recomendaciones */}
        {analysis.nextRecommendations && analysis.nextRecommendations.length > 0 && (
          <div className="bg-green-50 rounded-lg p-4">
            <h4 className="font-semibold mb-3 flex items-center text-green-800">
              <CheckCircle className="w-4 h-4 mr-2" />
              Próximos Pasos Recomendados:
            </h4>
            <ul className="space-y-2">
              {analysis.nextRecommendations.map((rec, index) => (
                <li key={index} className="flex items-start text-sm text-green-700">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 mt-2 flex-shrink-0" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Indicador de calidad general */}
        <div className="text-center pt-4 border-t border-gray-200">
          {analysis.confidence >= 80 && analysis.riskFactors.length === 0 && (
            <div className="text-green-600 font-medium">
              ✅ ¡Respuesta excelente! Continúe con este nivel de preparación.
            </div>
          )}
          {analysis.confidence >= 60 && analysis.confidence < 80 && (
            <div className="text-yellow-600 font-medium">
              👍 Buena respuesta, pero puede mejorar siendo más específico.
            </div>
          )}
          {analysis.confidence < 60 && (
            <div className="text-red-600 font-medium">
              🔄 Practique más esta respuesta antes de continuar.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};