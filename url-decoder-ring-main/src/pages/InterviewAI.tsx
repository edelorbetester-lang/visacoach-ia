import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Play, 
  RotateCcw, 
  CheckCircle, 
  AlertCircle,
  Brain,
  Volume2,
  ArrowLeft,
  Award,
  BarChart3,
  Clock,
  Target
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAudioRecording } from "@/services/AudioRecordingService";
import { useAIInterview, UserProfile } from "@/services/AIInterviewService";
import { ConversationalFlowService, InterviewQuestion } from "@/services/ConversationalFlowService";
import { AudioControls } from "@/components/interview/AudioControls";
import { AnalysisDisplay } from "@/components/interview/AnalysisDisplay";
import { useToast } from "@/hooks/use-toast";

const InterviewAI = () => {
  const { toast } = useToast();
  
  // Estado del simulador
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [responses, setResponses] = useState<Array<{
    questionId: string;
    response: string;
    analysis: any;
    timestamp: Date;
  }>>([]);
  const [sessionProgress, setSessionProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState<Date>(new Date());
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Servicios
  const audioService = useAudioRecording();
  const { analyzeResponse, setProfile } = useAIInterview();

  // Perfil por defecto para demo
  const defaultProfile: UserProfile = {
    age: 30,
    purpose: 'turismo',
    financialStatus: 'medium',
    previousDenials: 0,
    employment: 'empleado',
    maritalStatus: 'soltero',
    hasChildren: false,
    travelHistory: [],
    englishLevel: 'basic'
  };

  // Inicializar simulador
  useEffect(() => {
    const initializeInterview = async () => {
      try {
        // Configurar perfil
        setProfile(defaultProfile);
        
        // Generar preguntas personalizadas
        const selectedQuestions = ConversationalFlowService.selectQuestionsForProfile(defaultProfile);
        setQuestions(selectedQuestions);
        
        // Inicializar servicio de audio
        await audioService.initializeService();
        
        toast({
          title: "Simulador Inicializado",
          description: `Preparado para ${selectedQuestions.length} preguntas personalizadas.`,
        });
      } catch (error) {
        console.error('Error initializing interview:', error);
        toast({
          title: "Error de Inicialización",
          description: "No se pudo inicializar el simulador. Intentando modo de solo texto.",
          variant: "destructive"
        });
      }
    };

    initializeInterview();
    setSessionStartTime(new Date());
  }, []);

  // Manejar grabación y análisis
  const handleRecordingComplete = useCallback(async () => {
    if (!audioService.transcription) return;

    setIsAnalyzing(true);
    
    try {
      const currentQuestion = questions[currentQuestionIndex];
      const transcriptionText = audioService.transcription.text;
      
      // Analizar respuesta con IA
      const analysis = analyzeResponse(currentQuestion.question, transcriptionText);
      
      // Guardar respuesta
      const newResponse = {
        questionId: currentQuestion.id,
        response: transcriptionText,
        analysis,
        timestamp: new Date()
      };
      
      setResponses(prev => [...prev, newResponse]);
      setCurrentAnalysis(analysis);
      
      // Calcular progreso
      const newProgress = ConversationalFlowService.calculateProgress(
        currentQuestionIndex + 1,
        questions.length,
        [...responses, newResponse]
      );
      setSessionProgress(newProgress);
      
      toast({
        title: "Respuesta Analizada",
        description: `Confianza: ${analysis.confidence}% | Relevancia: ${analysis.relevanceScore}%`,
      });
      
    } catch (error) {
      console.error('Error analyzing response:', error);
      toast({
        title: "Error de Análisis",
        description: "No se pudo analizar la respuesta. Intente de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  }, [audioService.transcription, questions, currentQuestionIndex, analyzeResponse, responses]);

  // Efecto para procesar transcripción
  useEffect(() => {
    if (audioService.transcription && !audioService.isRecording && !audioService.isAnalyzing) {
      handleRecordingComplete();
    }
  }, [audioService.transcription, audioService.isRecording, audioService.isAnalyzing, handleRecordingComplete]);

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnalysis(null);
      audioService.reset();
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setCurrentAnalysis(null);
      audioService.reset();
    }
  };

  // Obtener pregunta actual
  const currentQuestion = questions[currentQuestionIndex];
  
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="text-center p-8">
            <Brain className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Iniciando Simulador IA</h2>
            <p className="text-gray-600">Configurando preguntas personalizadas...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2 text-gray-600 hover:text-primary transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Volver</span>
            </Link>
            <div className="h-6 w-px bg-gray-300" />
            <h1 className="text-xl font-bold text-gray-900">Simulador de Entrevista IA</h1>
          </div>
          <Badge className="bg-primary text-white">
            <Brain className="w-4 h-4 mr-2" />
            Sesión Activa
          </Badge>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Section */}
        <Card className="mb-8 gradient-card border-0 shadow-lg">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Progreso de la Entrevista</CardTitle>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                Pregunta {currentQuestionIndex + 1} de {questions.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Progress value={sessionProgress} className="h-3" />
              <div className="flex justify-between text-sm text-gray-600">
                <span>Inicio</span>
                <span>{Math.round(sessionProgress)}% Completado</span>
                <span>Finalización</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Interview Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Question Card */}
            <Card className="gradient-card border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Pregunta del Oficial</CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center space-x-2"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{isPlaying ? "Pausar" : "Reproducir"}</span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <p className="text-lg font-medium text-gray-800 leading-relaxed mb-4">
                      "{currentQuestion.question}"
                    </p>
                    {currentQuestion.context && (
                      <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-400">
                        <p className="text-sm text-blue-800">
                          <strong>💡 Consejo:</strong> {currentQuestion.context}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Audio Controls */}
                  <AudioControls
                    isRecording={audioService.isRecording}
                    isAnalyzing={audioService.isAnalyzing || isAnalyzing}
                    hasPermission={audioService.hasPermission}
                    error={audioService.error}
                    onStartRecording={audioService.startRecording}
                    onStopRecording={async () => { await audioService.stopRecording(); }}
                    disabled={!audioService.isSupported}
                  />

                  {/* Navigation Controls */}
                  <div className="flex items-center justify-center space-x-4 mt-6">
                    <Button
                      variant="outline"
                      onClick={handlePrevQuestion}
                      disabled={currentQuestionIndex === 0}
                      className="flex items-center space-x-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Anterior</span>
                    </Button>

                    <Button
                      variant="outline"
                      onClick={handleNextQuestion}
                      disabled={currentQuestionIndex === questions.length - 1 || !currentAnalysis}
                      className="flex items-center space-x-2"
                    >
                      <span>Siguiente</span>
                      <Play className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Transcription Display */}
                  {audioService.transcription && (
                    <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                      <h4 className="font-medium text-green-800 mb-2">Su respuesta transcrita:</h4>
                      <p className="text-green-700 italic">"{audioService.transcription.text}"</p>
                    </div>
                  )}
              </CardContent>
            </Card>
          </div>

          {/* Analysis Sidebar */}
          <div className="space-y-6">
            {/* Analysis Display */}
            <AnalysisDisplay 
              analysis={currentAnalysis} 
              isLoading={isAnalyzing || audioService.isAnalyzing}
            />

            {/* Tips Card */}
            <Card className="border-0 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  <span>Consejos para esta Pregunta</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {ConversationalFlowService.generateContextualTips(currentQuestion, defaultProfile).map((tip, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-gray-700">{tip}</p>
                    </div>
                  ))}
                  <div className="mt-4 p-3 bg-yellow-100 rounded-lg">
                    <p className="text-xs text-yellow-800">
                      💡 <strong>Recuerde:</strong> Mantenga contacto visual con la cámara y hable con claridad y confianza.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Session Stats */}
            <Card className="gradient-card border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Estadísticas de Sesión</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Tiempo Transcurrido</span>
                    <span className="font-medium">
                      {Math.floor((Date.now() - sessionStartTime.getTime()) / 60000)}:
                      {String(Math.floor(((Date.now() - sessionStartTime.getTime()) % 60000) / 1000)).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Progreso</span>
                    <span className="font-medium">{currentQuestionIndex + 1}/{questions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Respuestas Completadas</span>
                    <span className="font-medium">{responses.length}</span>
                  </div>
                  {responses.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Confianza Promedio</span>
                      <span className="font-medium text-primary">
                        {Math.round(responses.reduce((sum, r) => sum + r.analysis.confidence, 0) / responses.length)}%
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-center space-x-4">
          <Button 
            variant="outline" 
            size="lg" 
            className="px-8"
            onClick={() => {
              // Reset session
              setCurrentQuestionIndex(0);
              setResponses([]);
              setCurrentAnalysis(null);
              setSessionProgress(0);
              audioService.reset();
            }}
          >
            Reiniciar Sesión
          </Button>
          <Button 
            size="lg" 
            className="gradient-primary text-white border-0 hover:opacity-90 px-8"
            disabled={responses.length < questions.length}
            onClick={() => {
              const report = ConversationalFlowService.generateSessionReport(questions, responses);
              toast({
                title: "Sesión Completada",
                description: `Puntuación final: ${report.overallScore}% | Probabilidad de aprobación: ${report.approvalProbability}%`,
              });
            }}
          >
            {responses.length >= questions.length ? "Ver Resultados Finales" : `Completar Entrevista (${responses.length}/${questions.length})`}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InterviewAI;