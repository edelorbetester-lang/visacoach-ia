import { UserProfile, AnalysisResult } from './AIInterviewService';

export interface InterviewQuestion {
  id: string;
  question: string;
  category: 'purpose' | 'ties' | 'financial' | 'personal' | 'travel_history';
  difficulty: 'easy' | 'medium' | 'hard';
  expectedAnswerType: 'short' | 'detailed' | 'documentation';
  context?: string;
  followUp?: string[];
  redFlags?: string[];
  goodAnswers?: string[];
  tips?: string[];
}

export interface SessionState {
  currentQuestionIndex: number;
  completedQuestions: string[];
  responses: Array<{
    questionId: string;
    response: string;
    analysis: AnalysisResult;
    timestamp: Date;
  }>;
  sessionProgress: number;
  overallScore: number;
}

export class ConversationalFlowService {
  private static readonly QUESTION_BANK: Record<string, InterviewQuestion[]> = {
    purpose_general: [
      {
        id: 'purpose_main',
        question: '¿Cuál es el propósito específico de su viaje a Estados Unidos?',
        category: 'purpose',
        difficulty: 'easy',
        expectedAnswerType: 'detailed',
        context: 'Sea específico pero natural. Mencione lugares, actividades y duración aproximada.',
        tips: [
          'Use palabras como "turismo", "conocer", "visitar"',
          'Mencione lugares específicos (Disney, Nueva York, Miami)',
          'Indique duración aproximada del viaje'
        ],
        goodAnswers: [
          'Viajar como turista para conocer Nueva York y Miami por 2 semanas',
          'Visitar los parques temáticos de Orlando con mi familia por 10 días'
        ],
        redFlags: ['trabajar', 'buscar empleo', 'estudiar', 'quedarme', 'vivir permanente']
      },
      {
        id: 'purpose_duration',
        question: '¿Cuánto tiempo exactamente planea quedarse en Estados Unidos?',
        category: 'purpose',
        difficulty: 'medium',
        expectedAnswerType: 'short',
        context: 'Sea específico con fechas. Muestre que tiene un plan definido de regreso.',
        tips: [
          'Mencione fechas específicas de ida y vuelta',
          'Justifique la duración con actividades planificadas',
          'Muestre que tiene responsabilidades que le hacen regresar'
        ]
      },
      {
        id: 'purpose_activities',
        question: '¿Qué lugares específicos planea visitar y qué actividades realizará?',
        category: 'purpose',
        difficulty: 'medium',
        expectedAnswerType: 'detailed',
        context: 'Demuestre que ha investigado y planificado su viaje.',
        followUp: ['¿Ya tiene reservaciones de hotel?', '¿Tiene un itinerario detallado?']
      }
    ],
    
    financial_status: [
      {
        id: 'financial_funding',
        question: '¿Cómo va a financiar su viaje y estadía en Estados Unidos?',
        category: 'financial',
        difficulty: 'easy',
        expectedAnswerType: 'detailed',
        context: 'Demuestre solvencia financiera propia y estabilidad económica.',
        tips: [
          'Mencione fuentes de ingresos propios',
          'Hable de ahorros acumulados',
          'Evite mencionar préstamos o dinero de terceros'
        ],
        goodAnswers: [
          'Con mis ahorros del trabajo que he acumulado durante 2 años',
          'Trabajo como ingeniero y tengo fondos suficientes en mi cuenta bancaria'
        ],
        redFlags: ['préstamo', 'me van a enviar', 'alguien me paga', 'empeñé', 'deuda']
      },
      {
        id: 'financial_evidence',
        question: '¿Puede mostrarme evidencia de sus fondos financieros?',
        category: 'financial',
        difficulty: 'hard',
        expectedAnswerType: 'documentation',
        context: 'Presente documentos organizados y explique el origen de sus fondos.',
        tips: [
          'Tenga estados de cuenta bancarios actualizados',
          'Muestre constancia laboral con salario',
          'Explique el origen legítimo de sus fondos'
        ]
      }
    ],

    ties_strong: [
      {
        id: 'ties_main',
        question: '¿Qué vínculos tiene con República Dominicana que garanticen su regreso?',
        category: 'ties',
        difficulty: 'medium',
        expectedAnswerType: 'detailed',
        context: 'Enfatice trabajo estable, familia dependiente, propiedades y responsabilidades.',
        tips: [
          'Mencione trabajo estable y responsabilidades laborales',
          'Hable de familia que depende de usted',
          'Destaque propiedades o inversiones locales'
        ],
        goodAnswers: [
          'Trabajo como gerente en una empresa local desde hace 5 años y tengo empleados bajo mi responsabilidad',
          'Tengo casa propia, mi esposa e hijos dependen de mí, y manejo un negocio familiar'
        ],
        redFlags: ['nada especial', 'no tengo', 'sin compromisos', 'podría quedarme']
      },
      {
        id: 'ties_employment',
        question: '¿Cuál es su situación laboral actual y desde cuándo trabaja ahí?',
        category: 'ties',
        difficulty: 'easy',
        expectedAnswerType: 'detailed',
        context: 'Demuestre estabilidad laboral y compromiso con su empleador.',
        followUp: ['¿Su empleador conoce sobre su viaje?', '¿Tiene permiso aprobado?']
      }
    ],

    personal_background: [
      {
        id: 'personal_family',
        question: '¿Cuál es su estado civil y tiene hijos?',
        category: 'personal',
        difficulty: 'easy',
        expectedAnswerType: 'short',
        context: 'La familia puede ser un vínculo fuerte o factor de riesgo migratorio.',
        tips: [
          'Si tiene familia, enfatice su dependencia de usted',
          'Si es soltero, enfoque en otros vínculos fuertes',
          'Mencione responsabilidades familiares'
        ]
      }
    ],

    travel_history: [
      {
        id: 'travel_previous',
        question: '¿Ha visitado Estados Unidos u otros países anteriormente?',
        category: 'travel_history',
        difficulty: 'medium',
        expectedAnswerType: 'detailed',
        context: 'El historial de viajes puede demostrar que respeta las leyes migratorias.',
        tips: [
          'Si ha viajado antes, enfatice que siempre regresó',
          'Mencione otros países visitados con visas respetadas',
          'Si es primera vez, sea honesto pero confiado'
        ]
      }
    ]
  };

  // Seleccionar preguntas según perfil del usuario
  static selectQuestionsForProfile(profile: UserProfile): InterviewQuestion[] {
    const questions: InterviewQuestion[] = [];
    
    // Preguntas obligatorias para todos
    questions.push(...this.QUESTION_BANK.purpose_general);
    
    // Preguntas basadas en empleo
    if (profile.employment !== 'desempleado') {
      questions.push(...this.QUESTION_BANK.ties_strong);
    }
    
    // Preguntas financieras según estatus
    questions.push(...this.QUESTION_BANK.financial_status);
    
    // Preguntas personales
    questions.push(...this.QUESTION_BANK.personal_background);
    
    // Preguntas de historial si tiene denegaciones previas
    if (profile.previousDenials > 0) {
      questions.push({
        id: 'denial_history',
        question: '¿Por qué le negaron la visa anteriormente y qué ha cambiado en su situación?',
        category: 'travel_history',
        difficulty: 'hard',
        expectedAnswerType: 'detailed',
        context: 'Sea honesto pero enfoque en cambios positivos en su situación.',
        tips: [
          'Reconozca la denegación anterior sin defensiveness',
          'Enfoque en mejoras específicas en su situación',
          'Demuestre que entiende los motivos de la denegación'
        ]
      });
    }
    
    // Preguntas de historial de viajes
    if (profile.travelHistory.length > 0) {
      questions.push(...this.QUESTION_BANK.travel_history);
    }
    
    return this.shuffleAndLimit(questions, 8); // Máximo 8 preguntas por sesión
  }

  // Obtener siguiente pregunta basada en respuesta anterior
  static getNextQuestion(
    currentQuestion: InterviewQuestion,
    analysis: AnalysisResult,
    remainingQuestions: InterviewQuestion[]
  ): InterviewQuestion | null {
    // Si la respuesta tuvo factores de riesgo, hacer pregunta de seguimiento
    if (analysis.riskFactors.length > 0 && currentQuestion.followUp) {
      const followUpQuestion: InterviewQuestion = {
        id: `${currentQuestion.id}_followup`,
        question: currentQuestion.followUp[0],
        category: currentQuestion.category,
        difficulty: 'hard',
        expectedAnswerType: 'detailed',
        context: 'Esta pregunta surge de su respuesta anterior. Sea más específico y claro.'
      };
      return followUpQuestion;
    }
    
    // Si la confianza es muy baja, hacer pregunta relacionada más fácil
    if (analysis.confidence < 60) {
      const easyQuestions = remainingQuestions.filter(q => 
        q.difficulty === 'easy' && q.category === currentQuestion.category
      );
      if (easyQuestions.length > 0) {
        return easyQuestions[0];
      }
    }
    
    // Continuar con el siguiente en la lista
    return remainingQuestions[0] || null;
  }

  // Generar consejos contextuales
  static generateContextualTips(
    question: InterviewQuestion,
    profile: UserProfile
  ): string[] {
    const tips = [...(question.tips || [])];
    
    // Consejos específicos por perfil
    if (question.category === 'ties' && profile.hasChildren) {
      tips.push('Enfatice que sus hijos dependen de usted y necesitan su presencia');
    }
    
    if (question.category === 'financial' && profile.employment === 'empleado') {
      tips.push('Mencione la estabilidad de su empleo y antigüedad en la empresa');
    }
    
    if (question.category === 'purpose' && profile.purpose === 'turismo') {
      tips.push('Sea específico sobre lugares turísticos que planea visitar');
    }
    
    return tips;
  }

  // Evaluar si la sesión debe continuar
  static shouldContinueSession(
    responses: Array<{ analysis: AnalysisResult }>,
    targetQuestionCount: number
  ): boolean {
    // Continuar si no hemos alcanzado el número objetivo
    if (responses.length < targetQuestionCount) return true;
    
    // Parar si hay demasiados factores de riesgo
    const totalRiskFactors = responses.reduce(
      (sum, r) => sum + r.analysis.riskFactors.length, 0
    );
    if (totalRiskFactors > 3) return false;
    
    // Parar si el promedio de confianza es muy bajo
    const avgConfidence = responses.reduce(
      (sum, r) => sum + r.analysis.confidence, 0
    ) / responses.length;
    if (avgConfidence < 50) return false;
    
    return responses.length < 10; // Máximo absoluto
  }

  // Calcular progreso de la sesión
  static calculateProgress(
    currentIndex: number,
    totalQuestions: number,
    responses: Array<{ analysis: AnalysisResult }>
  ): number {
    const baseProgress = (currentIndex / totalQuestions) * 80; // 80% por completar preguntas
    
    // 20% adicional por calidad de respuestas
    if (responses.length > 0) {
      const avgConfidence = responses.reduce(
        (sum, r) => sum + r.analysis.confidence, 0
      ) / responses.length;
      const qualityBonus = (avgConfidence / 100) * 20;
      return Math.min(100, baseProgress + qualityBonus);
    }
    
    return baseProgress;
  }

  // Utilidades privadas
  private static shuffleAndLimit<T>(array: T[], limit: number): T[] {
    const shuffled = [...array].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, limit);
  }

  // Generar reporte final de sesión
  static generateSessionReport(
    questions: InterviewQuestion[],
    responses: Array<{
      questionId: string;
      response: string;
      analysis: AnalysisResult;
      timestamp: Date;
    }>
  ) {
    const analyses = responses.map(r => r.analysis);
    const avgConfidence = analyses.reduce((sum, a) => sum + a.confidence, 0) / analyses.length;
    const totalRiskFactors = analyses.reduce((sum, a) => sum + a.riskFactors.length, 0);
    
    // Calcular probabilidad de aprobación
    let approvalProbability = avgConfidence;
    
    // Ajustes basados en factores específicos
    if (totalRiskFactors === 0) approvalProbability += 10;
    if (totalRiskFactors > 2) approvalProbability -= 20;
    
    const strongResponses = analyses.filter(a => a.confidence >= 80).length;
    approvalProbability += (strongResponses / analyses.length) * 15;
    
    approvalProbability = Math.max(0, Math.min(100, approvalProbability));
    
    return {
      overallScore: Math.round(avgConfidence),
      approvalProbability: Math.round(approvalProbability),
      totalQuestions: responses.length,
      strongResponses,
      riskFactors: totalRiskFactors,
      recommendations: this.generateRecommendations(avgConfidence, totalRiskFactors),
      nextSteps: this.generateNextSteps(approvalProbability)
    };
  }

  private static generateRecommendations(avgConfidence: number, riskFactors: number): string[] {
    const recommendations: string[] = [];
    
    if (avgConfidence >= 80 && riskFactors === 0) {
      recommendations.push('🎉 ¡Excelente preparación! Está listo para la entrevista real.');
      recommendations.push('📋 Organice todos sus documentos según la lista proporcionada.');
    } else if (avgConfidence >= 60) {
      recommendations.push('👍 Buena preparación general, pero practique más las áreas débiles.');
      recommendations.push('📚 Revise las respuestas con menor puntuación y practíquelas.');
    } else {
      recommendations.push('⚠️ Necesita más preparación antes de la entrevista real.');
      recommendations.push('🔄 Repita el simulador enfocándose en sus áreas más débiles.');
    }
    
    if (riskFactors > 0) {
      recommendations.push('🚨 Evite usar términos que puedan malinterpretarse como intención migratoria.');
    }
    
    return recommendations;
  }

  private static generateNextSteps(approvalProbability: number): string[] {
    const steps: string[] = [];
    
    if (approvalProbability >= 80) {
      steps.push('📅 Programe su cita consular con confianza');
      steps.push('📄 Prepare todos los documentos requeridos');
      steps.push('👔 Practique su presentación personal');
    } else if (approvalProbability >= 60) {
      steps.push('🔄 Repita el simulador 2-3 veces más');
      steps.push('📖 Estudie la guía DS-160 detalladamente');
      steps.push('💰 Fortalezca su evidencia financiera');
    } else {
      steps.push('⏳ Tome más tiempo para prepararse');
      steps.push('🎯 Enfoque en mejorar sus vínculos con RD');
      steps.push('💼 Considere mejorar su situación laboral/financiera');
    }
    
    return steps;
  }
}